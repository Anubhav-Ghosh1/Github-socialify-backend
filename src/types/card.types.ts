export interface RepoData {
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  forks: number;
  open_issues: number;
  pulls_url: string;
  updated_at: string;
  owner: {
    login: string;
    avatar_url: string;
  };
}