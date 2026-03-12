import api from '../api/axiosInstance';

const STATUS_BADGE = {
  OPEN: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  IN_PROGRESS: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  DONE: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
};

const STATUS_LABEL = {
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
};

const NEXT_STATUS = {
  OPEN: 'IN_PROGRESS',
  IN_PROGRESS: 'DONE',
};

const ADVANCE_LABEL = {
  IN_PROGRESS: '→ In Progress',
  DONE: '→ Done',
};

export default function TaskRow({ task, onAdvance }) {
  const nextStatus = NEXT_STATUS[task.status];

  async function handleAdvance() {
    await api.patch(`/api/tasks/${task.id}/status`, { status: nextStatus });
    onAdvance();
  }

  return (
    <tr className="hover:bg-zinc-900/40 transition-colors">
      <td className="px-5 py-3.5 text-sm font-medium text-white">{task.title}</td>
      <td className="px-5 py-3.5 text-sm text-zinc-500 max-w-xs truncate">
        {task.description ?? <span className="text-zinc-700">—</span>}
      </td>
      <td className="px-5 py-3.5">
        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${STATUS_BADGE[task.status]}`}>
          {STATUS_LABEL[task.status]}
        </span>
      </td>
      <td className="px-5 py-3.5 text-sm text-zinc-600 whitespace-nowrap tabular-nums">
        {new Date(task.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
      </td>
      <td className="px-5 py-3.5 text-right">
        <button
          onClick={handleAdvance}
          disabled={!nextStatus}
          className="text-xs px-3 py-1.5 rounded-lg border font-medium transition-all
            disabled:opacity-20 disabled:cursor-not-allowed disabled:border-zinc-800 disabled:text-zinc-700
            enabled:border-zinc-700 enabled:text-zinc-400 enabled:hover:border-zinc-500 enabled:hover:text-white enabled:hover:bg-zinc-800"
        >
          {nextStatus ? ADVANCE_LABEL[nextStatus] : 'Completed'}
        </button>
      </td>
    </tr>
  );
}
