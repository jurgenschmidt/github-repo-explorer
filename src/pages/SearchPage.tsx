import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import { searchQueries } from '@/api/github';
import { Input } from '@/components/ui/input';
import useDebounce from '@/hooks/useDebounce';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 400);

  const { data, isLoading } = useQuery(
    searchQueries.repositoriesList({ q: debouncedQuery, page: 1, per_page: 10 })
  );

  return (
    <div>
      <div>
        <Input
          value={query}
          onChange={(e) => setQuery((e.target as HTMLInputElement).value)}
          placeholder="Search repositories"
        />
      </div>
      <div>{!isLoading && data?.items?.map((repo) => <div>{repo.full_name}</div>)}</div>
      <div>Pagination</div>
    </div>
  );
}
