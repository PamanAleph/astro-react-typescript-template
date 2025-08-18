<script setup lang="ts">
import { ref } from 'vue';
import type { TodoFormData, Todo } from '../types';

interface Props {
  onSubmit: (data: TodoFormData) => Promise<Todo>;
  loading: boolean;
}

const props = defineProps<Props>();

const title = ref('');
const completed = ref(false);

const handleSubmit = async (e: Event) => {
  e.preventDefault();
  if (!title.value.trim()) {
    return;
  }

  try {
    await props.onSubmit({ title: title.value.trim(), completed: completed.value });
    title.value = '';
    completed.value = false;
  } catch {
    // Error handled by parent component
  }
};
</script>

<template>
  <form @submit="handleSubmit" class="space-y-4 p-4 border border-gray-200 rounded-lg">
    <h2 class="text-lg font-semibold text-gray-900">Add New Todo</h2>

    <div>
      <label for="title" class="block text-sm font-medium text-gray-700 mb-1">
        Title
      </label>
      <input
        type="text"
        id="title"
        v-model="title"
        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Enter todo title..."
        :disabled="loading"
      />
    </div>

    <div class="flex items-center">
      <input
        type="checkbox"
        id="completed"
        v-model="completed"
        class="w-4 h-4 text-blue-600 rounded"
        :disabled="loading"
      />
      <label for="completed" class="ml-2 text-sm text-gray-700">
        Mark as completed
      </label>
    </div>

    <button
      type="submit"
      :disabled="loading || !title.trim()"
      class="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {{ loading ? 'Adding...' : 'Add Todo' }}
    </button>
  </form>
</template>