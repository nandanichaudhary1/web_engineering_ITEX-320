import { UsersService } from "../services/users.service.js";

export class UsersController {
  constructor() {
    this.usersService = new UsersService();
  }

  create = async (req, res) => {
    const user = await this.usersService.create(req.body);

    res
      .status(201)
      .location(`/api/users/${user.id}`)
      .json({ data: user });
  };

  findAll = async (req, res) => {
    const result = await this.usersService.findAll(req.query);

    res.status(200).json(result);
  };

  findById = async (req, res) => {
    const user = await this.usersService.findById(req.params.id);

    res.status(200).json({ data: user });
  };

  update = async (req, res) => {
    const user = await this.usersService.update(
      req.params.id,
      req.body
    );

    res.status(200).json({ data: user });
  };

  delete = async (req, res) => {
    await this.usersService.delete(req.params.id);

    res.status(204).end();
  };
}
