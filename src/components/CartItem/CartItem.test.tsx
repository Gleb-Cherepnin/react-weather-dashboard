import { fireEvent, render, screen } from '@testing-library/react';
import { testProducts } from '../../test/products';
import { useShopStore } from '../../store/useShopStore';
import { CartItem } from './CartItem';

describe('CartItem', () => {
  beforeEach(() => {
    useShopStore.setState({
      products: testProducts,
      items: { 1: 2 },
    });
    localStorage.clear();
  });

  it('renders product information and quantity', () => {
    render(<CartItem id={1} />);

    expect(screen.getByText('Backpack')).toBeInTheDocument();
    expect(screen.getByText('$10.50 each')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('$21.00')).toBeInTheDocument();
  });

  it('increases quantity', () => {
    render(<CartItem id={1} />);

    fireEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));

    expect(useShopStore.getState().items).toEqual({ 1: 3 });
  });

  it('decreases quantity', () => {
    render(<CartItem id={1} />);

    fireEvent.click(screen.getByRole('button', { name: 'Decrease quantity' }));

    expect(useShopStore.getState().items).toEqual({ 1: 1 });
  });

  it('removes product from cart', () => {
    render(<CartItem id={1} />);

    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));

    expect(useShopStore.getState().items).toEqual({});
  });

  it('renders nothing when product does not exist', () => {
    const { container } = render(<CartItem id={999} />);

    expect(container.firstChild).toBeNull();
  });
});
