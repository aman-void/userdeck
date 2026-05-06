interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-lg border border-rose-200 bg-rose-50 p-6 text-rose-900">
      <p className="font-semibold">Something went wrong</p>
      <p className="mt-2 text-sm leading-6">{message}</p>
      <button
        className="mt-5 rounded-md bg-rose-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-800"
        type="button"
        onClick={onRetry}
      >
        Try again
      </button>
    </div>
  );
}
