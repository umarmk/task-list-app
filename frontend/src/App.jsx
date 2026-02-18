import { useEffect, useState } from 'react';
import { createTask, deleteTask, getTasks, patchTask } from './api';

// Main UI for viewing and managing tasks.
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Load tasks once when the component mounts.
  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      setLoading(true);
      setError('');
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateTask(event) {
    event.preventDefault();
    if (!newTitle.trim()) return;

    try {
      setLoading(true);
      setError('');
      await createTask(newTitle.trim());
      setNewTitle('');
      await loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(task) {
    try {
      setLoading(true);
      setError('');
      await patchTask(task.id, { completed: !task.completed });
      await loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(taskId) {
    try {
      setLoading(true);
      setError('');
      await deleteTask(taskId);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Task List</h1>
        <p className="hint">Open browser console to see frontend request logs.</p>

        <form onSubmit={handleCreateTask} className="row">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Enter a task title"
          />
          <button type="submit" disabled={loading}>
            Add Task
          </button>
        </form>

        {error && <p className="error">{error}</p>}
        {loading && <p className="hint">Loading...</p>}

        <ul className="list">
          {tasks.map((task) => (
            <li key={task.id} className="item">
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task)}
                />
                <span className={task.completed ? 'done' : ''}>{task.title}</span>
              </label>
              <button onClick={() => handleDelete(task.id)} className="danger">
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
