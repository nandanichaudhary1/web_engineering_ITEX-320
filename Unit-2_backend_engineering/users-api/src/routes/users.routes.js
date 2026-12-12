import { Router } from "express";
import { UsersController } from "../controllers/users.controller.js";
import { validateBody } from "../middleware/validate-body.js";
import { userSchema } from "../validators/user.schema.js";

const router = Router();
const usersController = new UsersController();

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

export default router;
