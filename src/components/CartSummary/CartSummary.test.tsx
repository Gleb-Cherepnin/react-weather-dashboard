import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { testProducts } from '../../test/products';
import { useShopStore } from '../../store/useShopStore';
import { CartSummary } from './CartSummary';

describe('CartSummary', () => {
  beforeEach(() => {
    useShopStore.setState({
      products: testProducts,
      items: { 1: 2, 2: 1 },
    });
    localStorage.clear();
  });

  it('displays the number of items in cart', () => {
    render(
      <MemoryRouter>
        <CartSummary />
      </MemoryRouter>,
    );

    expect(screen.getByText('3 items')).toBeInTheDocument();
  });

  it('displays the total price', () => {
    render(
      <MemoryRouter>
        <CartSummary />
      </MemoryRouter>,
    );

    expect(screen.getByText('$41.00')).toBeInTheDocument();
  });

  it('renders a link to the cart', () => {
    render(
      <MemoryRouter>
        <CartSummary />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Open cart' })).toHaveAttribute('href', '/cart');
  });
});
