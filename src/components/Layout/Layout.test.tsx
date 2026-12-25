import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { getProducts } from '../../api/products';
import { useShopStore } from '../../store/useShopStore';
import { testProducts } from '../../test/products';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Layout } from './Layout';

vi.mock('../../api/products');

describe('Layout', () => {
  it('shows the page frame and loads products', async () => {
    vi.mocked(getProducts).mockResolvedValue(testProducts);

    render(
      <MemoryRouter>
        <ThemeProvider>
          <Layout />
        </ThemeProvider>
      </MemoryRouter>,
    );

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('complementary', { name: 'Cart summary' })).toBeInTheDocument();
    await waitFor(() => expect(useShopStore.getState().products).toEqual(testProducts));
  });
});
