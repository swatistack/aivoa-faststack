import { useEffect, useState } from 'react';
import { getTodos, createTodo, toggleTodo, deleteTodo } from './api';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const data = await getTodos();
    setTodos(data);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function add(e) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    const newItem = await createTodo(value);
    setTodos(prev => [newItem, ...prev]);
    setTitle('');
  }

  async function toggle(t) {
    const updated = await toggleTodo(t.id, !t.done);
    setTodos(prev => prev.map(x => (x.id === t.id ? updated : x)));
  }

  async function remove(id) {
    await deleteTodo(id);
    setTodos(prev => prev.filter(x => x.id !== id));
  }

  return (
    <div style={{ maxWidth: 640, margin: '40px auto', padding: 16 }}>
      <h1 style={{ marginBottom: 12 }}>AIVOA Quick Todos</h1>
      <form onSubmit={add} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a task..."
          style={{ flex: 1, padding: 10 }}
        />
        <button type="submit">Add</button>
      </form>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {todos.map((t) => (
            <li
              key={t.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 0',
                borderBottom: '1px solid #eee'
              }}
            >
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" checked={t.done} onChange={() => toggle(t)} />
                <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</span>
              </label>
              <button onClick={() => remove(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
