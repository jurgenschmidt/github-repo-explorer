import { useEffect, useState } from 'react';

export const usePagination = ({ pageSize = 10, query }: { pageSize?: number; query?: string }) => {
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    setPage(1);
  }, [query]);

  return {
    page,
    setPage,
    pageSize
  };
};
