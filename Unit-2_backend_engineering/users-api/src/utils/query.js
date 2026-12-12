export function parsePagination(query) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);

  const requestedLimit = Number.parseInt(query.limit, 10) || 20;
  const limit = Math.min(100, Math.max(1, requestedLimit));

  return {
    page,
    limit,
    offset: (page - 1) * limit,
  };
}

export function parseSort(query, allowedFields, defaultSort = "createdAt") {
  const sortBy = query.sortBy || defaultSort;
  const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";

  if (!allowedFields.includes(sortBy)) {
    return {
      sortBy: defaultSort,
      sortOrder,
    };
  }

  return {
    sortBy,
    sortOrder,
  };
}

export function pageLinks(page, limit, total) {
  const totalPages = Math.ceil(total / limit);

  return {
    currentPage: page,
    totalPages,
    totalItems: total,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}
