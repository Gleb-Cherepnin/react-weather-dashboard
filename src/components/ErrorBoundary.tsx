import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Ошибка приложения:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-fallback">
          <h1>Что-то пошло не так</h1>
          <p>Произошла непредвиденная ошибка.</p>
          <button type="button" onClick={() => window.location.reload()}>
            Перезагрузить страницу
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

interface ErrorTestButtonProps {
  enabled?: boolean;
}

export function ErrorTestButton({ enabled = false }: ErrorTestButtonProps) {
  if (enabled) {
    throw new Error('Тестовая ошибка Error Boundary');
  }

  return null;
}
