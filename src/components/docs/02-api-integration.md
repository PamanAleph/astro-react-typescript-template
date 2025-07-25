# Integrasi API dalam Komponen

Komponen React sering kali perlu mengambil data dari atau mengirim data ke server. Proyek ini menggunakan `fetch` API standar web untuk berkomunikasi dengan API routes Astro.

## Pola Pengambilan Data

Untuk pengambilan data di sisi klien, kami menggunakan custom hooks untuk merangkum logika pengambilan, state (loading, error, data), dan caching.

### Contoh: Custom Hook `useTodos`

Berikut adalah contoh custom hook untuk mengambil daftar "todos":

```typescript
// src/components/shared/hooks/useTodos.ts
import { useState, useEffect } from 'react';
import type { Todo } from '../types'; // Asumsi tipe Todo ada

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/todos/get');
        if (!response.ok) {
          throw new Error('Gagal mengambil todos');
        }
        const data = await response.json();
        setTodos(data.todos);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTodos();
  }, []);

  return { todos, isLoading, error };
};
```

### Menggunakan Hook di Komponen

```tsx
// src/components/content/TodoList.tsx
import React from 'react';
import { useTodos } from '../shared/hooks/useTodos';

const TodoList = () => {
  const { todos, isLoading, error } = useTodos();

  if (isLoading) return <p>Memuat...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.task}</li>
      ))}
    </ul>
  );
};

export default TodoList;
```

## Mengirim Data (Mutasi)

Untuk operasi `POST`, `PUT`, `PATCH`, atau `DELETE`, kita dapat membuat fungsi di dalam komponen atau di dalam hook yang melakukan permintaan `fetch`.

### Contoh: Menambah Todo Baru

```tsx
// ... di dalam komponen AddTodoForm
const handleSubmit = async (event: React.FormEvent) => {
  event.preventDefault();
  const task = event.currentTarget.task.value;

  try {
    const response = await fetch('/api/todos/post', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ task, completed: false }),
    });

    if (!response.ok) {
      throw new Error('Gagal menambahkan todo');
    }

    // Berhasil, mungkin memicu pengambilan ulang data atau memperbarui state secara lokal
    console.log('Todo berhasil ditambahkan!');
  } catch (error) {
    console.error(error);
  }
};
```

## Standar

-   **Gunakan Custom Hooks**: Selalu enkapsulasi logika pengambilan data yang kompleks atau dapat digunakan kembali di dalam custom hooks.
-   **Tangani State**: Selalu tangani state `loading` dan `error` untuk memberikan umpan balik yang jelas kepada pengguna.
-   **Gunakan Konstanta API**: Simpan URL endpoint API di `src/constant/api.ts` untuk menghindari string hardcoded.
-   **Validasi Sisi Klien**: Gunakan Zod untuk memvalidasi data form sebelum mengirimkannya ke API untuk mengurangi permintaan yang tidak perlu.