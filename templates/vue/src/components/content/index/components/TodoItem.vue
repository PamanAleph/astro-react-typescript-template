<script setup lang="ts">
import type { Todo } from '../types';

interface Props {
  todo: Todo;
  onDelete: (id: number) => void;
}

const props = defineProps<Props>();
</script>

<template>
  <div class="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
    <div class="flex items-center space-x-3">
      <input 
        type="checkbox" 
        :checked="todo.completed" 
        readonly 
        class="w-4 h-4 text-blue-600 rounded" 
      />
      <div>
        <h3 :class="`text-sm font-medium ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`">
          {{ todo.title }}
        </h3>
        <p class="text-xs text-gray-500">
          ID: {{ todo.id }} | User: {{ todo.userId }}
        </p>
      </div>
    </div>
    <button
      @click="onDelete(todo.id)"
      class="px-3 py-1 text-xs text-red-600 border border-red-600 rounded hover:bg-red-50"
    >
      Delete
    </button>
  </div>
</template>