import { loadCart, saveCart } from './cartStorage';
import { useShopStore } from './useShopStore';

const STORAGE_KEY = 'mini-shop-cart';

describe('cartStorage', () => {
  beforeEach(() => {
    localStorage.clear();

    useShopStore.setState({
      items: {},
    });
  });

  it('restores saved cart', () => {
    saveCart({ 3: 2, 8: 1 });

    expect(loadCart()).toEqual({ 3: 2, 8: 1 });
  });

  it('returns an empty cart when storage is empty', () => {
    expect(loadCart()).toEqual({});
  });

  it.each(['broken json', 'null', '[1,2]', '{"1":-5}', '{"1":"two"}'])(
    'returns an empty cart for invalid data: %s',
    (value) => {
      localStorage.setItem(STORAGE_KEY, value);

      expect(loadCart()).toEqual({});
    },
  );

  it('saves cart automatically after changing the store', () => {
    useShopStore.getState().addItem(1);

    expect(loadCart()).toEqual({ 1: 1 });
  });
});
