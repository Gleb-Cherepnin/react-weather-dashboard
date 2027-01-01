import { parseCacheTtl } from './cacheTtl.ts';

describe('parseCacheTtl', () => {
  it('returns a valid number', () => {
    expect(parseCacheTtl('60000')).toBe(60_000);
  });

  it.each([undefined, '', '   ', 'abc', '-100', '0'])('uses the default for %j', (value) => {
    expect(parseCacheTtl(value)).toBe(300_000);
  });
});
