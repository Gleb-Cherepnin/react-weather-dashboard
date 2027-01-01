import { getErrorMessage } from '../utils/getErrorMessage.ts';

interface ErrorMessageProps {
  error: Error;
  onRetry: () => void;
  isRetrying: boolean;
}

export function ErrorMessage({ error, onRetry, isRetrying }: ErrorMessageProps) {
  return (
    <div role="alert" className="error-message">
      <p>{getErrorMessage(error)}</p>

      <button type="button" onClick={onRetry} disabled={isRetrying}>
        Retry
      </button>
    </div>
  );
}
