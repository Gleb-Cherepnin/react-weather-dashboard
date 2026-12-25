import { testProducts } from '../test/products';
import { selectCartIds, selectItemCount, selectTotal } from './selectors';
import { useShopStore } from './useShopStore';

describe('cart selectors', () => {
  beforeEach(() => {
    localStorage.clear();

    useShopStore.setState({
      products: testProducts,
      items: { 1: 2, 2: 1 },
    });
  });

  it('returns cart product IDs', () => {
    expect(selectCartIds(useShopStore.getState())).toEqual([1, 2]);
  });

  it('returns total item count', () => {
    expect(selectItemCount(useShopStore.getState())).toBe(3);
  });

  it('calculates cart total', () => {
    expect(selectTotal(useShopStore.getState())).toBe(41);
  });

  it('returns zero when cart is empty', () => {
    useShopStore.setState({ items: {} });

    expect(selectTotal(useShopStore.getState())).toBe(0);
  });
});
