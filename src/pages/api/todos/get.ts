import type { APIRoute } from 'astro';
import { API_URL } from '../../../constant/api';

// GET all todos
export const GET: APIRoute = async () => {
  try {
    const response = await fetch(`${API_URL}/todos`);
    if (!response.ok) {
      return new Response(JSON.stringify({ msg: `Error fetching todos: ${response.statusText}` }), {
        status: response.status,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }
    const data = await response.json();
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ msg: `Server Error: ${error.message}` }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
};