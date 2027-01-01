const DEFAULT_CACHE_TTL = 5 * 60 * 1000;

export function parseCacheTtl(value: string | undefined): number {
  if (value === undefined || value.trim() === '') {
    return DEFAULT_CACHE_TTL;
  }

  const parsedValue = Number(value);

  if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
    return DEFAULT_CACHE_TTL;
  }

  return parsedValue;
}

export const CACHE_TTL = parseCacheTtl(import.meta.env.VITE_CACHE_TTL);
