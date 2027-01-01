import { ApiError } from './github.ts';
import { shouldRetry } from './queryClient.ts';

describe('shouldRetry', () => {
  it('retries a server error on the first attempt', () => {
    expect(shouldRetry(0, new ApiError(500))).toBe(true);
  });

  it('does not retry a server error on the second attempt', () => {
    expect(shouldRetry(1, new ApiError(500))).toBe(false);
  });

  it('does not retry a client error', () => {
    expect(shouldRetry(0, new ApiError(404))).toBe(false);
  });

  it.each([403, 404, 422, 429])('does not retry API error with status %i', (status) => {
    expect(shouldRetry(0, new ApiError(status))).toBe(false);
  });

  it('retries a network error on the first attempt', () => {
    expect(shouldRetry(0, new Error('Network error'))).toBe(true);
  });

  it('does not retry a network error on the second attempt', () => {
    expect(shouldRetry(1, new Error('Network error'))).toBe(false);
  });
});
