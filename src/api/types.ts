export interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  owner: {
    login: string;
    avatar_url: string;
  };
}

export interface SearchReposResponse {
  total_count: number;
  incomplete_results: boolean;
  items: Repository[];
}

export interface RepositoryDetails extends Repository {
  subscribers_count: number;
  license: { name: string } | null;
  forks_count: number;
  open_issues_count: number;
  topics: string[];
  html_url: string;
  created_at: string;
}
