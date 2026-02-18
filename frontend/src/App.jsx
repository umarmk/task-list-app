import { useEffect, useState } from 'react';
import { createTask, deleteTask, getTasks, patchTask } from './api';

// Main UI for viewing and managing tasks.
export default function App() {
  // tasks: list rendered on screen
  const [tasks, setTasks] = useState([]);
  // newTitle: value currently typed in the input
  const [newTitle, setNewTitle] = useState('');
  // loading/error: simple request state for user feedback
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
      // Calls backend GET /tasks through api.js helper.
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateTask(event) {
    // Prevent page refresh caused by form submit.
    event.preventDefault();
    if (!newTitle.trim()) return;

    try {
      setLoading(true);
      setError('');
      // Calls backend POST /tasks with { title }.
      await createTask(newTitle.trim());
      setNewTitle('');
      // Reload to display server state after mutation.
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
      // Calls backend PATCH /tasks/:id to flip completed.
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
      // Calls backend DELETE /tasks/:id.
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
        {/* Network logs for each request/response appear in browser console. */}
        <p className="hint">Open browser console to see frontend request logs.</p>

        {/* Create-task form */}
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

        {/* Current tasks from backend */}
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
