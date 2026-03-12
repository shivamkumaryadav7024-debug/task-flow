export default function Pagination({ offset, limit, total, onPrev, onNext }) {
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="flex items-center justify-between px-1 py-2">
      <button
        onClick={onPrev}
        disabled={offset === 0}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-900 hover:border-zinc-700 text-zinc-400 hover:text-zinc-300 transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Prev
      </button>
      <span className="text-xs text-zinc-600 tabular-nums">
        Page {currentPage} of {totalPages}
        <span className="ml-2 text-zinc-700">({total})</span>
      </span>
      <button
        onClick={onNext}
        disabled={offset + limit >= total}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-900 hover:border-zinc-700 text-zinc-400 hover:text-zinc-300 transition-colors"
      >
        Next
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
