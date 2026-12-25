import { render, screen } from '@testing-library/react';
import { StatusMessage } from './StatusMessage';

describe('StatusMessage', () => {
  it('renders title and text', () => {
    render(<StatusMessage title="Error" text="Something went wrong" />);

    expect(screen.getByText('Error')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('renders children', () => {
    render(
      <StatusMessage title="Empty">
        <button>Go back</button>
      </StatusMessage>,
    );

    expect(screen.getByRole('button', { name: 'Go back' })).toBeInTheDocument();
  });
});
