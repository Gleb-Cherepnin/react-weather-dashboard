import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from './ThemeProvider';
import { useTheme } from './useTheme';

function TestComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <p>{theme}</p>
      <button type="button" onClick={toggleTheme}>
        Toggle theme
      </button>
    </div>
  );
}

describe('ThemeProvider', () => {
  it('provides dark theme by default', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>,
    );

    expect(screen.getByText('dark')).toBeInTheDocument();
  });

  it('changes theme from dark to light', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Toggle theme' }));

    expect(screen.getByText('light')).toBeInTheDocument();
  });

  it('updates document theme attribute', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>,
    );

    expect(document.documentElement.dataset.theme).toBe('dark');

    fireEvent.click(screen.getByRole('button', { name: 'Toggle theme' }));

    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('throws an error when useTheme is used outside ThemeProvider', () => {
    function InvalidComponent() {
      useTheme();
      return null;
    }

    expect(() => render(<InvalidComponent />)).toThrow(
      'useTheme must be used within ThemeProvider',
    );
  });
});
