import express from "express";
import { config } from "./config/env.js";
import { requestId } from "./middleware/request-id.js";
import { requestLogger } from "./middleware/request-logger.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { errorHandler } from "./middleware/error-handler.js";
import usersRouter from "./routes/users.routes.js";

const app = express();

app.use(requestId);
app.use(requestLogger);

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

app.use("/api/users", usersRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
