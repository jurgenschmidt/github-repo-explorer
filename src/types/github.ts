export interface Owner {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface Repository {
  id: number;
  full_name: string;
  owner: Owner;
  html_url: string;
  description: string | null;
  stargazers_count: number;
}

export interface SearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: Repository[];
}
