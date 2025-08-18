import { useState } from 'react';
import type { TodoFormData, Todo } from '../types';

interface TodoFormProps {
  onSubmit: (data: TodoFormData) => Promise<Todo>;
  loading: boolean;
}

export const TodoForm = ({ onSubmit, loading }: TodoFormProps) => {
  const [title, setTitle] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      return;
    }

    try {
      await onSubmit({ title: title.trim(), completed });
      setTitle('');
      setCompleted(false);
    } catch {
      // Error handled by parent component
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border border-gray-200 rounded-lg">
      <h2 className="text-lg font-semibold text-gray-900">Add New Todo</h2>

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e): void => setTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter todo title..."
          disabled={loading}
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="completed"
          checked={completed}
          onChange={(e): void => setCompleted(e.target.checked)}
          className="w-4 h-4 text-blue-600 rounded"
          disabled={loading}
        />
        <label htmlFor="completed" className="ml-2 text-sm text-gray-700">
          Mark as completed
        </label>
      </div>

      <button
        type="submit"
        disabled={loading || !title.trim()}
        className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Adding...' : 'Add Todo'}
      </button>
    </form>
  );
};
