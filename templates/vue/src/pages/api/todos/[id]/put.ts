import type { APIRoute } from 'astro';
import { API_URL } from '../../../../constant/api';

// Enable server-side rendering for dynamic API routes
export const prerender = false;

// PUT (update) a todo by ID
export const PUT: APIRoute = async ({ params, request }) => {
  const { id } = params;
  try {
    const body = await request.json();
    const response = await fetch(`${API_URL}/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      return new Response(JSON.stringify({ msg: `Error updating todo: ${response.statusText}` }), {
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
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(JSON.stringify({ msg: `Server Error: ${errorMessage}` }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
};
