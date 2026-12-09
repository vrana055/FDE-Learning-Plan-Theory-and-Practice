import { createHash, timingSafeEqual } from "node:crypto";
import Fastify, { type FastifyReply, type FastifyRequest } from "fastify";
import { z } from "zod";

type Scope = "read" | "write";

const sha256 = (s: string) => createHash("sha256").update(s).digest();

// Keys come from the environment. Only hashes are kept in memory.
// Format: API_KEYS="reader:read,writer:read+write"
function loadKeys(raw: string): { hash: Buffer; scopes: Set<string> }[] {
  return raw.split(",").map((item) => {
    const [key, scopes = ""] = item.split(":");
    return { hash: sha256(key), scopes: new Set(scopes.split("+")) };
  });
}

const ticketInput = z.object({
  title: z.string().min(1).max(200),
  priority: z.enum(["low", "medium", "high"]),
});

type Ticket = z.infer<typeof ticketInput> & { id: number; status: string };

export function buildApp(apiKeys = process.env.API_KEYS ?? "dev-key:read+write") {
  const app = Fastify();
  const keys = loadKeys(apiKeys);
  const tickets = new Map<number, Ticket>();
  let nextId = 1;

  // 401 = we don't know who you are. 403 = we know, but you may not do this.
  const requireScope =
    (scope: Scope) => async (req: FastifyRequest, reply: FastifyReply) => {
      const header = req.headers.authorization;
      if (!header?.startsWith("Bearer ")) {
        return reply
          .code(401)
          .header("WWW-Authenticate", "Bearer")
          .send({ error: "Missing bearer token" });
      }
      const presented = sha256(header.slice("Bearer ".length));
      // Hashes are fixed length, so timingSafeEqual is safe to call.
      const match = keys.find((k) => timingSafeEqual(k.hash, presented));
      if (!match) {
        return reply
          .code(401)
          .header("WWW-Authenticate", "Bearer")
          .send({ error: "Invalid API key" });
      }
      if (!match.scopes.has(scope)) {
        return reply.code(403).send({ error: `Needs scope '${scope}'` });
      }
    };

  const parseId = (raw: string) => {
    const id = Number(raw);
    return Number.isInteger(id) ? id : undefined;
  };

  app.get<{ Querystring: { priority?: string } }>(
    "/tickets",
    { preHandler: requireScope("read") },
    async (req) =>
      [...tickets.values()].filter(
        (t) => !req.query.priority || t.priority === req.query.priority,
      ),
  );

  app.get<{ Params: { id: string } }>(
    "/tickets/:id",
    { preHandler: requireScope("read") },
    async (req, reply) => {
      const ticket = tickets.get(parseId(req.params.id) ?? -1);
      return ticket ?? reply.code(404).send({ error: "Ticket not found" });
    },
  );

  app.post("/tickets", { preHandler: requireScope("write") }, async (req, reply) => {
    const parsed = ticketInput.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(422).send({ error: "Validation failed", details: parsed.error.issues });
    }
    const ticket: Ticket = { id: nextId++, status: "open", ...parsed.data };
    tickets.set(ticket.id, ticket);
    return reply.code(201).header("Location", `/tickets/${ticket.id}`).send(ticket);
  });

  app.put<{ Params: { id: string } }>(
    "/tickets/:id",
    { preHandler: requireScope("write") },
    async (req, reply) => {
      const id = parseId(req.params.id) ?? -1;
      const existing = tickets.get(id);
      if (!existing) return reply.code(404).send({ error: "Ticket not found" });
      const parsed = ticketInput.safeParse(req.body);
      if (!parsed.success) {
        return reply.code(422).send({ error: "Validation failed", details: parsed.error.issues });
      }
      const updated: Ticket = { id, status: existing.status, ...parsed.data };
      tickets.set(id, updated);
      return updated;
    },
  );

  app.delete<{ Params: { id: string } }>(
    "/tickets/:id",
    { preHandler: requireScope("write") },
    async (req, reply) => {
      const id = parseId(req.params.id) ?? -1;
      if (!tickets.delete(id)) return reply.code(404).send({ error: "Ticket not found" });
      return reply.code(204).send();
    },
  );

  return app;
}
