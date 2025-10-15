import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import { searchQueries } from '@/api/github';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle
} from '@/components/ui/item';
import useDebounce from '@/hooks/useDebounce';
import { usePagination } from '@/hooks/usePagination';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 400);
  const { page, setPage, pageSize } = usePagination({
    pageSize: 10,
    query: debouncedQuery
  });

  const { data, isLoading } = useQuery(
    searchQueries.repositoriesList({ q: debouncedQuery, page, per_page: pageSize })
  );

  const totalCount = data?.total_count ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const pages = useMemo(() => {
    const pagesToShow = 5;
    const start = Math.max(1, page - Math.floor(pagesToShow / 2));
    return Array.from(
      { length: Math.min(pagesToShow, totalPages - start + 1) },
      (_, i) => start + i
    );
  }, [page, totalPages]);

  return (
    <div className="space-y-4">
      <div>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search repositories"
        />
      </div>
      <ItemGroup className="space-y-2">
        {!isLoading &&
          data?.items?.map((repo) => (
            <Item variant="outline" key={repo.id}>
              <ItemMedia>
                <Avatar className="size-10">
                  <AvatarImage src={repo.owner.avatar_url} alt={repo.owner.login} />
                  <AvatarFallback>{repo.owner.login.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>
                  <a href={repo.html_url} target="_blank" rel="noreferrer">
                    {repo.full_name}
                  </a>
                </ItemTitle>
                <ItemDescription>{repo.description}</ItemDescription>
              </ItemContent>
              <ItemActions>⭐ {repo.stargazers_count.toLocaleString()}</ItemActions>
            </Item>
          ))}
      </ItemGroup>

      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={() => setPage(1)} disabled={page === 1}>
          First
        </Button>
        <Button
          variant="ghost"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Prev
        </Button>

        {pages.map((p) => (
          <Button key={p} variant={p === page ? 'default' : 'ghost'} onClick={() => setPage(p)}>
            {p}
          </Button>
        ))}

        <Button
          variant="ghost"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >
          Next
        </Button>
        <Button variant="ghost" onClick={() => setPage(totalPages)} disabled={page === totalPages}>
          Last
        </Button>

        <div className="text-muted-foreground ml-4 text-sm">
          Page {page} / {totalPages}
        </div>
      </div>
    </div>
  );
}
