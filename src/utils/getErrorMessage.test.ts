import { ApiError } from '../api/github.ts';
import { getErrorMessage } from './getErrorMessage.ts';

describe('getErrorMessage', () => {
  it.each([
    [404, 'Repository not found.'],
    [403, 'GitHub API rate limit exceeded. Please wait and try again later.'],
    [429, 'GitHub API rate limit exceeded. Please wait and try again later.'],
    [422, 'Invalid search request.'],
    [500, 'GitHub is unavailable. Please try again later.'],
  ])('explains status %i', (status, message) => {
    expect(getErrorMessage(new ApiError(status))).toBe(message);
  });

  it('explains a network error', () => {
    expect(getErrorMessage(new Error('fail'))).toBe(
      'Network error. Please check your internet connection.',
    );
  });
});
