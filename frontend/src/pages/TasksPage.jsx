import { useState, useEffect, useCallback } from 'react';
import api from '../api/axiosInstance';
import Navbar from '../components/Navbar';
import Pagination from '../components/Pagination';
import NewTaskForm from '../components/NewTaskForm';
import TaskTable from '../components/TaskTable';

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'OPEN', label: 'Open' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'DONE', label: 'Done' },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [appliedQ, setAppliedQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { limit, offset };
      if (statusFilter) params.status = statusFilter;
      if (appliedQ) params.q = appliedQ;
      const res = await api.get('/api/tasks', { params });
      setTasks(res.data.data);
      setTotal(res.data.meta.total);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [appliedQ, statusFilter, offset, limit]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  function handleSearch(e) {
    e.preventDefault();
    setOffset(0);
    setAppliedQ(searchInput);
  }

  function handleStatusChange(e) {
    setOffset(0);
    setStatusFilter(e.target.value);
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-xl font-semibold text-white tracking-tight">Tasks</h1>
            <p className="text-sm text-zinc-500 mt-0.5">{total} task{total !== 1 ? 's' : ''}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
          <form onSubmit={handleSearch} className="flex gap-2 flex-1">
            <input
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              placeholder="Search tasks…"
              className="flex-1 px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-sm font-medium rounded-lg transition-colors"
            >
              Search
            </button>
          </form>

          <select
            value={statusFilter}
            onChange={handleStatusChange}
            className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm text-zinc-300 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors"
          >
            {STATUS_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="border border-zinc-800 rounded-xl overflow-hidden">
          <TaskTable
            tasks={tasks}
            loading={loading}
            error={error}
            onAdvance={fetchTasks}
          />
        </div>

        <div className="mt-4">
          <Pagination
            offset={offset}
            limit={limit}
            total={total}
            onPrev={() => setOffset(o => o - limit)}
            onNext={() => setOffset(o => o + limit)}
          />
        </div>

        <div className="mt-10 pt-8 border-t border-zinc-800">
          <NewTaskForm onCreated={() => { setOffset(0); fetchTasks(); }} />
        </div>
      </main>
    </div>
  );
}

