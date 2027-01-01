import { ApiError } from '../api/github.ts';

export function getErrorMessage(error: Error): string {
  if (!(error instanceof ApiError)) {
    return 'Network error. Please check your internet connection.';
  }

  if (error.status === 403 || error.status === 429) {
    return 'GitHub API rate limit exceeded. Please wait and try again later.';
  }

  if (error.status === 404) {
    return 'Repository not found.';
  }

  if (error.status === 422) {
    return 'Invalid search request.';
  }

  if (error.status >= 500) {
    return 'GitHub is unavailable. Please try again later.';
  }

  return 'Something went wrong. Please try again.';
}
