import { buildApp } from "./app.js";

const app = buildApp();
const port = Number(process.env.PORT ?? 3000);

app.listen({ port, host: "127.0.0.1" }).then(() => {
  console.log(`Listening on http://127.0.0.1:${port}`);
});
