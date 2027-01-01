import { useQueryClient } from '@tanstack/react-query';

interface RefreshButtonProps {
  queryKey: readonly unknown[];
  isRefreshing: boolean;
}

export function RefreshButton({ queryKey, isRefreshing }: RefreshButtonProps) {
  const queryClient = useQueryClient();

  function handleClick() {
    queryClient.invalidateQueries({ queryKey });
  }

  return (
    <button type="button" onClick={handleClick} disabled={isRefreshing}>
      Refresh
    </button>
  );
}
