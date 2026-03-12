import { useState } from 'react';
import api from '../api/axiosInstance';

export default function NewTaskForm({ onCreated }) {
  const [form, setForm] = useState({ title: '', description: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/api/tasks', form);
      setForm({ title: '', description: '' });
      onCreated();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-4">Add a task</p>

      {error && (
        <div className="mb-4 px-4 py-3 rounded-lg bg-red-950/60 border border-red-900/50 text-red-400 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          placeholder="Task title"
          className="flex-1 px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors"
        />
        <input
          type="text"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description (optional)"
          className="flex-1 px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors"
        />
        <button
          type="submit"
          disabled={loading || !form.title.trim()}
          className="px-5 py-2.5 bg-white hover:bg-zinc-100 disabled:opacity-30 disabled:cursor-not-allowed text-black text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
        >
          {loading ? 'Adding…' : 'Add Task'}
        </button>
      </form>
    </div>
  );
}
