const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export async function getTodos() {
  const res = await fetch(`${API_BASE}/api/todos`);
  return res.json();
}

export async function createTodo(title) {
  const res = await fetch(`${API_BASE}/api/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });
  return res.json();
}

export async function toggleTodo(id, done) {
  const res = await fetch(`${API_BASE}/api/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done })
  });
  return res.json();
}

export async function deleteTodo(id) {
  await fetch(`${API_BASE}/api/todos/${id}`, { method: 'DELETE' });
}