interface LoaderProps {
  label?: string;
}

export function Loader({ label = "Loading" }: LoaderProps) {
  return (
    <div className="flex min-h-52 items-center justify-center rounded-lg border border-slate-200 bg-white/85 p-8 text-slate-600">
      <div className="flex items-center gap-3">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-700" />
        <span>{label}</span>
      </div>
    </div>
  );
}
