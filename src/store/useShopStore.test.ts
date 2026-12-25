import { vi } from 'vitest';
import { getProducts } from '../api/products';
import { testProducts } from '../test/products';
import { useShopStore } from './useShopStore';

vi.mock('../api/products');

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();

  useShopStore.setState({
    products: [],
    isLoading: false,
    error: null,
    items: {},
  });
});

describe('cart actions', () => {
  it('adds an item to the cart', () => {
    useShopStore.getState().addItem(1);

    expect(useShopStore.getState().items).toEqual({ 1: 1 });
  });

  it('increases quantity when adding the same item again', () => {
    useShopStore.setState({ items: { 1: 1 } });

    useShopStore.getState().addItem(1);

    expect(useShopStore.getState().items).toEqual({ 1: 2 });
  });

  it('removes an item from the cart', () => {
    useShopStore.setState({ items: { 1: 2, 5: 1 } });

    useShopStore.getState().removeItem(5);

    expect(useShopStore.getState().items).toEqual({ 1: 2 });
  });

  it('changes item quantity', () => {
    useShopStore.setState({ items: { 1: 1 } });

    useShopStore.getState().setQuantity(1, 3);

    expect(useShopStore.getState().items).toEqual({ 1: 3 });
  });

  it('removes an item when quantity is zero', () => {
    useShopStore.setState({ items: { 1: 2 } });

    useShopStore.getState().setQuantity(1, 0);

    expect(useShopStore.getState().items).toEqual({});
  });
});

describe('fetchProducts', () => {
  it('stores products after successful loading', async () => {
    vi.mocked(getProducts).mockResolvedValue(testProducts);

    await useShopStore.getState().fetchProducts();

    expect(useShopStore.getState().products).toEqual(testProducts);
    expect(useShopStore.getState().isLoading).toBe(false);
    expect(useShopStore.getState().error).toBe(null);
  });

  it('stores an error when loading fails', async () => {
    vi.mocked(getProducts).mockRejectedValue(new Error('Server is down'));

    await useShopStore.getState().fetchProducts();

    expect(useShopStore.getState().error).toBe('Server is down');
    expect(useShopStore.getState().isLoading).toBe(false);
  });
});
