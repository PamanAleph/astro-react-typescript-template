import type { APIRoute } from 'astro';
import { API_URL } from '../../../../constant/api';

// Enable server-side rendering for dynamic API routes
export const prerender = false;

// GET a todo by ID
export const GET: APIRoute = async ({ params }) => {
  const { id } = params;
  try {
    const response = await fetch(`${API_URL}/todos/${id}`);
    if (!response.ok) {
      return new Response(JSON.stringify({ msg: `Todo with id ${id} not found` }), {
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
