export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/** Shapes a `findAndCount` result into the API's standard paginated response. */
export function toPaginated<T>(
  [items, total]: [T[], number],
  page: number,
  limit: number,
): Paginated<T> {
  return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
}

export function toSkipTake(page: number, limit: number) {
  return { skip: (page - 1) * limit, take: limit };
}
