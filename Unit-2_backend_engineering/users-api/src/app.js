import express from "express";
import { config } from "./config/env.js";
import { requestId } from "./middleware/request-id.js";
import { requestLogger } from "./middleware/request-logger.js";
import { requireJson } from "./middleware/require-json.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { errorHandler } from "./middleware/error-handler.js";
import { createUsersRouter } from "./routes/users.routes.js";

export function createApp({ usersController }) {
  const app = express();

  app.use(requestId);

  if (config.nodeEnv !== "test") {
    app.use(requestLogger);
  }

  app.use(requireJson);

  app.use(
    express.json({
      limit: config.bodyLimit,
    })
  );

  app.get("/health", (req, res) => {
    res.status(200).json({
      status: "ok",
      message: "Users API is running.",
    });
  });

  const usersRouter = createUsersRouter(usersController);

  app.use("/api/users", usersRouter);
  app.use("/api/v1/users", usersRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
