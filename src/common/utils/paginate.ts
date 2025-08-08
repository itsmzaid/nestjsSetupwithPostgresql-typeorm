export const getPagination = (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  return { limit, offset };
};

export const getPagingData = (data, page = 1, limit = 10) => {
  const { count: totalItems, rows: records } = data;
  const totalPages = Math.ceil(totalItems / limit);
  return {
    totalItems,
    totalPages,
    currentPage: +page,
    records,
  };
};
