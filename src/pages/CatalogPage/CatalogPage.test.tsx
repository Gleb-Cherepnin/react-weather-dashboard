import { render, screen } from '@testing-library/react';
import { testProducts } from '../../test/products';
import { useShopStore } from '../../store/useShopStore';
import { CatalogPage } from './CatalogPage';

describe('CatalogPage', () => {
  beforeEach(() => {
    useShopStore.setState({
      products: testProducts,
      isLoading: false,
      error: null,
      items: {},
    });
    localStorage.clear();
  });

  it('renders the list of products', () => {
    render(<CatalogPage />);

    expect(screen.getByText('Everything in')).toBeInTheDocument();
    expect(screen.getByText('Backpack')).toBeInTheDocument();
    expect(screen.getByText('T-shirt')).toBeInTheDocument();
  });

  it('shows loading message', () => {
    useShopStore.setState({ isLoading: true });

    render(<CatalogPage />);

    expect(screen.getByText('Loading products')).toBeInTheDocument();
  });

  it('shows error message', () => {
    useShopStore.setState({
      error: 'Server is down',
    });

    render(<CatalogPage />);

    expect(screen.getByText('Could not load products')).toBeInTheDocument();
    expect(screen.getByText('Server is down')).toBeInTheDocument();
  });
});
