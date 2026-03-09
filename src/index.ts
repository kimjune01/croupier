import { serve } from "@hono/node-server";
import { createApp } from "./server.js";

const app = createApp();
const port = Number(process.env.PORT ?? 3000);

serve({ fetch: app.fetch, port }, () => {
  console.log(`Croupier relay listening on http://localhost:${port}`);
});
