import { screen } from '@testing-library/react';
import { renderApp } from './test/renderWithProviders.tsx';

describe('App', () => {
  it('renders the app heading', () => {
    renderApp('/');

    expect(screen.getByRole('heading', { name: /github explorer/iu })).toBeInTheDocument();
  });

  it('shows the not found page for an unknown path', () => {
    renderApp('/abc');

    expect(screen.getByRole('heading', { name: /page not found/iu })).toBeInTheDocument();
  });
});
