import { ref, onMounted } from 'vue';
import type { Todo, TodoFormData } from '../components/content/index/types';

export const useTodos = () => {
  const todos = ref<Todo[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchTodos = async (): Promise<void> => {
    loading.value = true;
    error.value = null;
    try {
      const response = await fetch('/api/todos/get');
      if (!response.ok) {
        throw new Error('Failed to fetch todos');
      }
      const data = await response.json();
      todos.value = data.slice(0, 10); // Limit to 10 items for demo
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'An error occurred';
    } finally {
      loading.value = false;
    }
  };

  const addTodo = async (todoData: TodoFormData): Promise<Todo> => {
    loading.value = true;
    error.value = null;
    try {
      const response = await fetch('/api/todos/post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todoData),
      });
      if (!response.ok) {
        throw new Error('Failed to add todo');
      }
      const newTodo = await response.json();
      todos.value = [newTodo, ...todos.value];
      return newTodo;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'An error occurred';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteTodo = async (id: number): Promise<void> => {
    loading.value = true;
    error.value = null;
    try {
      const response = await fetch(`/api/todos/${id}/delete`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete todo');
      }
      todos.value = todos.value.filter(todo => todo.id !== id);
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'An error occurred';
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    fetchTodos();
  });

  return {
    todos,
    loading,
    error,
    addTodo,
    deleteTodo,
    refetch: fetchTodos,
  };
};