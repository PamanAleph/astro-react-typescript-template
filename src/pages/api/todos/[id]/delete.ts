import type { APIRoute } from 'astro';
import { API_URL } from '../../../../constant/api';

// Enable server-side rendering for dynamic API routes
export const prerender = false;

// DELETE a todo by ID
export const DELETE: APIRoute = async ({ params }) => {
  const { id } = params;
  try {
    const response = await fetch(`${API_URL}/todos/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      return new Response(JSON.stringify({ msg: `Error deleting todo: ${response.statusText}` }), {
        status: response.status,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }
    return new Response(JSON.stringify({ msg: `Todo with id ${id} deleted successfully` }), {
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