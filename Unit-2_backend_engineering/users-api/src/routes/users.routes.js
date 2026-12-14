import { Router } from "express";
import { validateBody } from "../middleware/validate-body.js";
import { validateIdParam } from "../middleware/validate-id.js";
import { userSchema } from "../validators/user.schema.js";

export function createUsersRouter(usersController) {
  const router = Router();

  router.param("id", validateIdParam);

  router.post(
    "/",
    validateBody(userSchema),
    usersController.create
  );

  router.get("/", usersController.findAll);

  router.get("/:id", usersController.findById);

  router.patch(
    "/:id",
    validateBody(userSchema, { partial: true }),
    usersController.update
  );

  router.delete("/:id", usersController.delete);

  return router;
}
