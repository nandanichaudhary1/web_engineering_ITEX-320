import { createApp } from "./app.js";
import { createContainer } from "./container.js";
import { config } from "./config/env.js";

const container = createContainer();
const app = createApp(container);

const server = app.listen(config.port, config.host, () => {
  console.log(
    `Users API running at http://${config.host}:${config.port}`
  );
});

function shutdown(signal) {
  console.log(`${signal} received. Shutting down server...`);

  server.close(() => {
    console.log("Server closed.");
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
