import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "./app.js";

const READ = { authorization: "Bearer reader" };
const WRITE = { authorization: "Bearer writer" };
const body = { title: "Printer down", priority: "high" };

let app: ReturnType<typeof buildApp>;
beforeEach(() => {
  app = buildApp("reader:read,writer:read+write");
});

describe("auth", () => {
  it("no key is 401", async () => {
    expect((await app.inject({ method: "GET", url: "/tickets" })).statusCode).toBe(401);
  });

  it("bad key is 401", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/tickets",
      headers: { authorization: "Bearer nope" },
    });
    expect(res.statusCode).toBe(401);
  });

  it("read-only key cannot write: 403", async () => {
    const res = await app.inject({ method: "POST", url: "/tickets", headers: READ, payload: body });
    expect(res.statusCode).toBe(403);
  });
});

describe("tickets", () => {
  it("create then get", async () => {
    const created = await app.inject({ method: "POST", url: "/tickets", headers: WRITE, payload: body });
    expect(created.statusCode).toBe(201);
    const location = created.headers.location as string;
    expect(location).toBe(`/tickets/${created.json().id}`);
    const got = await app.inject({ method: "GET", url: location, headers: READ });
    expect(got.statusCode).toBe(200);
    expect(got.json().title).toBe("Printer down");
  });

  it("invalid priority is 422", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/tickets",
      headers: WRITE,
      payload: { title: "x", priority: "banana" },
    });
    expect(res.statusCode).toBe(422);
  });

  it("delete twice: 204 then 404, same final state", async () => {
    const created = await app.inject({ method: "POST", url: "/tickets", headers: WRITE, payload: body });
    const url = created.headers.location as string;
    expect((await app.inject({ method: "DELETE", url, headers: WRITE })).statusCode).toBe(204);
    expect((await app.inject({ method: "DELETE", url, headers: WRITE })).statusCode).toBe(404);
    expect((await app.inject({ method: "GET", url, headers: READ })).statusCode).toBe(404);
  });
});
