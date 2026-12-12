import { randomUUID } from "node:crypto";

export class InMemoryRepository {
  #rows = new Map();

  async findAll() {
    return structuredClone([...this.#rows.values()]);
  }

  async findById(id) {
    const row = this.#rows.get(id);
    return row ? structuredClone(row) : null;
  }

  async create(data) {
    const now = new Date().toISOString();

    const row = {
      id: randomUUID(),
      ...data,
      createdAt: now,
      updatedAt: now,
    };

    this.#rows.set(row.id, row);

    return structuredClone(row);
  }

  async update(id, data) {
    const existing = this.#rows.get(id);

    if (!existing) {
      return null;
    }

    const updated = {
      ...existing,
      ...data,
      id: existing.id,
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString(),
    };

    this.#rows.set(id, updated);

    return structuredClone(updated);
  }

  async delete(id) {
    return this.#rows.delete(id);
  }
}
