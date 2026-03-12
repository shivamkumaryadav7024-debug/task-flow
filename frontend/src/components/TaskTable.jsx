import TaskRow from './TaskRow';

export default function TaskTable({ tasks, loading, error, onAdvance }) {
  return (
    <div>
      {error && (
        <div className="px-5 py-3.5 bg-red-950/40 border-b border-red-900/40 text-red-400 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-24 text-sm text-zinc-600">
          <span className="inline-block w-4 h-4 border-2 border-zinc-800 border-t-zinc-500 rounded-full animate-spin mr-2.5" />
          Loading
        </div>
      ) : tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-700">
          <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p className="text-sm">No tasks yet</p>
          <p className="text-xs text-zinc-800 mt-1">Create one below to get started</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/80">
                <th className="px-5 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wider">Title</th>
                <th className="px-5 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wider">Description</th>
                <th className="px-5 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wider">Created</th>
                <th className="px-5 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {tasks.map(task => (
                <TaskRow key={task.id} task={task} onAdvance={onAdvance} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
