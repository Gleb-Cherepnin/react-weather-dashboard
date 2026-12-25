import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { testProducts } from '../../test/products';
import { useShopStore } from '../../store/useShopStore';
import { CartPage } from './CartPage';

describe('CartPage', () => {
  beforeEach(() => {
    useShopStore.setState({
      products: testProducts,
      isLoading: false,
      error: null,
      items: { 1: 2, 2: 1 },
    });
    localStorage.clear();
  });

  it('shows empty cart message', () => {
    useShopStore.setState({ items: {} });

    render(
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to catalog' })).toHaveAttribute('href', '/');
  });

  it('renders cart products', () => {
    render(
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('Your cart')).toBeInTheDocument();
    expect(screen.getByText('Backpack')).toBeInTheDocument();
    expect(screen.getByText('T-shirt')).toBeInTheDocument();
  });

  it('displays item count and total price', () => {
    render(
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('$41.00')).toBeInTheDocument();
  });

  it('shows loading message', () => {
    useShopStore.setState({ isLoading: true });

    render(
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('Loading products')).toBeInTheDocument();
  });

  it('shows error message', () => {
    useShopStore.setState({ error: 'Server is down' });

    render(
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('Could not load products')).toBeInTheDocument();
    expect(screen.getByText('Server is down')).toBeInTheDocument();
  });
});
