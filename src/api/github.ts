import { keepPreviousData, queryOptions, skipToken } from '@tanstack/react-query';

import { client } from '@/lib/client';
import type { SearchResponse } from '@/types/github';

type SearchQueryParams = {
  q: string;
  page?: number;
  per_page?: number;
};

export const searchQueries = {
  all: queryOptions({ queryKey: ['search'] as const }),
  repositories: () =>
    queryOptions({
      queryKey: [...searchQueries.all.queryKey, 'repositories'] as const
    }),
  repositoriesList: (queryParams: SearchQueryParams) =>
    queryOptions({
      queryKey: [...searchQueries.repositories().queryKey, { queryParams }] as const,
      queryFn: queryParams.q.trim().length > 0 ? () => searchRepositories(queryParams) : skipToken,
      placeholderData: queryParams?.page ? keepPreviousData : undefined
    })
};

export async function searchRepositories(queryParams: SearchQueryParams): Promise<SearchResponse> {
  const { data } = await client.get('/search/repositories', { params: queryParams });

  return data;
}
