import { UsersRepository } from "../repositories/users.repository.js";
import { hashPassword } from "../utils/password.js";
import { conflict, notFound } from "../utils/http-error.js";
import { validate } from "../validators/validate.js";
import { userSchema } from "../validators/user.schema.js";
import {
  parsePagination,
  parseSort,
  pageLinks,
} from "../utils/query.js";

const PUBLIC_FIELDS = [
  "id",
  "firstName",
  "lastName",
  "email",
  "phone",
  "dateOfBirth",
  "address",
  "role",
  "createdAt",
  "updatedAt",
];

function toPublicUser(user) {
  return Object.fromEntries(
    PUBLIC_FIELDS
      .filter((field) => user[field] !== undefined)
      .map((field) => [field, user[field]])
  );
}

export class UsersService {
  constructor(
    usersRepository = new UsersRepository(),
    options = {}
  ) {
    this.usersRepository = usersRepository;
    this.hashPassword = options.hash ?? hashPassword;
  }

  async create(data) {
    const cleanedData = validate(data, userSchema);

    const existingUser = await this.usersRepository.findByEmail(
      cleanedData.email
    );

    if (existingUser) {
      throw conflict("A user with this email already exists.");
    }

    cleanedData.passwordHash = await this.hashPassword(
      cleanedData.password
    );
    delete cleanedData.password;

    const user = await this.usersRepository.create({
      ...cleanedData,
      role: "customer",
    });

    return toPublicUser(user);
  }

  async findAll(query = {}) {
    const { page, limit, offset } = parsePagination(query);
    const { sortBy, sortOrder } = parseSort(
      query,
      ["firstName", "lastName", "email", "createdAt"],
      "createdAt"
    );

    const users = await this.usersRepository.findAll();

    const sortedUsers = users.sort((a, b) => {
      const comparison = String(a[sortBy]).localeCompare(
        String(b[sortBy])
      );

      return sortOrder === "asc" ? comparison : -comparison;
    });

    const paginatedUsers = sortedUsers.slice(
      offset,
      offset + limit
    );

    return {
      data: paginatedUsers.map(toPublicUser),
      pagination: pageLinks(page, limit, users.length),
    };
  }

  async findById(id) {
    const user = await this.usersRepository.findById(id);

    if (!user) {
      throw notFound("User not found.");
    }

    return toPublicUser(user);
  }

  async update(id, data) {
    const cleanedData = validate(data, userSchema, {
      partial: true,
    });

    if (cleanedData.email) {
      const existingUser = await this.usersRepository.findByEmail(
        cleanedData.email
      );

      if (existingUser && existingUser.id !== id) {
        throw conflict("A user with this email already exists.");
      }
    }

    if (cleanedData.password) {
      cleanedData.passwordHash = await this.hashPassword(
        cleanedData.password
      );
      delete cleanedData.password;
    }

    const user = await this.usersRepository.update(
      id,
      cleanedData
    );

    if (!user) {
      throw notFound("User not found.");
    }

    return toPublicUser(user);
  }

  async delete(id) {
    const deleted = await this.usersRepository.delete(id);

    if (!deleted) {
      throw notFound("User not found.");
    }
  }
}
