import { render, screen } from '@testing-library/react';
import { App } from './App';
import { getProducts } from './api/products';

vi.mock('./api/products');

describe('App', () => {
  it('renders the shop heading', async () => {
    vi.mocked(getProducts).mockResolvedValue([]);

    render(<App />);

    expect(await screen.findByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();
  });
});
