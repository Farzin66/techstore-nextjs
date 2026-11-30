"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-xl font-bold">Something went wrong!</h2>

      <p className="text-sm text-gray-500">
        {"An unexpected error occurred."}
      </p>

      <button
        type="button"
        onClick={() => reset()}
        className="rounded-md bg-primary px-5 py-2 text-white"
      >
        Try again
      </button>
    </div>
  );
}