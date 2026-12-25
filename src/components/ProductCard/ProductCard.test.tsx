import { fireEvent, render, screen } from '@testing-library/react';
import { testProducts } from '../../test/products';
import { useShopStore } from '../../store/useShopStore';
import { ProductCard } from './ProductCard';

describe('ProductCard', () => {
  beforeEach(() => {
    useShopStore.setState({ items: {} });
    localStorage.clear();
  });

  it('renders product information', () => {
    render(<ProductCard product={testProducts[0]} />);

    expect(screen.getByText('Backpack')).toBeInTheDocument();
    expect(screen.getByText('bags')).toBeInTheDocument();
    expect(screen.getByText('$10.50')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Backpack' })).toHaveAttribute(
      'src',
      'https://example.com/backpack.png',
    );
  });

  it('adds product to cart when button is clicked', () => {
    render(<ProductCard product={testProducts[0]} />);

    fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(useShopStore.getState().items).toEqual({ 1: 1 });
  });
});
