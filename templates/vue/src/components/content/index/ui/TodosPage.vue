<script setup lang="ts">
import { useTodos } from '../../../../composables/useTodos';
import TodoItem from '../components/TodoItem.vue';
import TodoForm from '../components/TodoForm.vue';

const { todos, loading, error, addTodo, deleteTodo, refetch } = useTodos();
</script>

<template>
  <div class="max-w-2xl mx-auto p-6 space-y-6">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Todo App Demo</h1>
      <p class="text-gray-600">Simple starter template with API integration</p>
    </div>

    <div v-if="error" class="p-4 bg-red-50 border border-red-200 rounded-lg">
      <p class="text-red-800 text-sm">{{ error }}</p>
      <button @click="refetch" class="mt-2 text-red-600 hover:text-red-800 text-sm underline">
        Try again
      </button>
    </div>

    <TodoForm :onSubmit="addTodo" :loading="loading" />

    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-semibold text-gray-900">Todos ({{ todos.length }})</h2>
        <button
          @click="refetch"
          :disabled="loading"
          class="px-3 py-1 text-sm text-blue-600 border border-blue-600 rounded hover:bg-blue-50 disabled:opacity-50"
        >
          {{ loading ? 'Loading...' : 'Refresh' }}
        </button>
      </div>

      <div v-if="loading && todos.length === 0" class="text-center py-8">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p class="text-gray-500 mt-2">Loading todos...</p>
      </div>
      
      <div v-else-if="todos.length === 0" class="text-center py-8">
        <p class="text-gray-500">No todos found. Add one above!</p>
      </div>
      
      <div v-else class="space-y-3">
        <TodoItem 
          v-for="todo in todos" 
          :key="todo.id" 
          :todo="todo" 
          :onDelete="deleteTodo" 
        />
      </div>
    </div>
  </div>
</template>