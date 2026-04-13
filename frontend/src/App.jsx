import { useEffect, useState } from 'react';
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
  updateTaskCompletion
} from './api/taskApi';
import { login, signup } from './api/authApi';
import AuthForm from './components/AuthForm';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('priority'); // 'priority' or 'date'
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [authMode, setAuthMode] = useState('login');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const isLoggedIn = !!localStorage.getItem('token');

  const getApiErrorMessage = (err, fallback) => {
    const data = err?.response?.data;

    if (!data) {
      return fallback;
    }

    if (typeof data === 'string') {
      return data;
    }

    if (data.message) {
      return data.message;
    }

    if (data.error) {
      return data.error;
    }

    // Spring validation errors may come in this shape
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      const firstError = data.errors[0];
      if (firstError?.defaultMessage) {
        return firstError.defaultMessage;
      }
      return JSON.stringify(firstError);
    }

    return fallback;
  };

  const fetchTasks = async () => {
    if (!isLoggedIn) {
      setTasks([]);
      return;
    }

    try {
      setLoading(true);
      setError('');
      const data = await getTasks(filter, search);
      setTasks(data);
    } catch {
      setError('Failed to load tasks. Is backend running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filter, search]);

  const handleAuth = async (payload) => {
    try {
      setError('');
      const response = authMode === 'signup' ? await signup(payload) : await login(payload);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify({ name: response.name, email: response.email }));
      setUser({ name: response.name, email: response.email });
      await fetchTasks();
    } catch (err) {
      const message = getApiErrorMessage(err, 'Authentication failed. Check your details.');
      setError(`Authentication failed: ${message}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setTasks([]);
    setEditingTask(null);
  };

  const handleSubmit = async (payload) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, payload);
        setEditingTask(null);
      } else {
        await createTask(payload);
      }
      await fetchTasks();
    } catch (err) {
      if (err?.response?.status === 401 || err?.response?.status === 403) {
        setError('Failed to save task: please login again.');
      } else {
        const message = getApiErrorMessage(err, 'Failed to save task.');
        setError(`Failed to save task: ${message}`);
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      await fetchTasks();
    } catch (err) {
      const message = getApiErrorMessage(err, 'Failed to delete task.');
      setError(`Failed to delete task: ${message}`);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      await updateTaskCompletion(task.id, !task.completed);
      await fetchTasks();
    } catch (err) {
      const message = getApiErrorMessage(err, 'Failed to update status.');
      setError(`Failed to update status: ${message}`);
    }
  };

  const sortTasks = (tasksToSort) => {
    const sorted = [...tasksToSort];
    if (sortBy === 'priority') {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      sorted.sort((a, b) => (priorityOrder[a.priority] || 3) - (priorityOrder[b.priority] || 3));
    } else if (sortBy === 'date') {
      sorted.sort((a, b) => new Date(b.deadline || 0) - new Date(a.deadline || 0));
    }
    return sorted;
  };

  const pendingCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="container">
      <div className="app-hero card">
        <h1>Priority Task Scheduler</h1>
        <p className="subtitle">Plan smart. Focus on high-priority work first.</p>

        {isLoggedIn && (
          <div className="stat-grid">
            <div className="stat-pill stat-total">
              <span className="stat-label">Total</span>
              <strong>{tasks.length}</strong>
            </div>
            <div className="stat-pill stat-pending">
              <span className="stat-label">Pending</span>
              <strong>{pendingCount}</strong>
            </div>
            <div className="stat-pill stat-completed">
              <span className="stat-label">Completed</span>
              <strong>{completedCount}</strong>
            </div>
          </div>
        )}
      </div>

      {user && (
        <div className="card auth-summary">
          <p>
            Logged in as <strong>{user.name}</strong> ({user.email})
          </p>
          <button className="danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}

      {!isLoggedIn && (
        <AuthForm
          mode={authMode}
          onSubmit={handleAuth}
          onSwitchMode={() => setAuthMode((prev) => (prev === 'login' ? 'signup' : 'login'))}
        />
      )}

      {isLoggedIn && (
        <div className="layout-container">
          <div className="left-panel">
            <h2>Add New Task</h2>
            <TaskForm
              onSubmit={handleSubmit}
              editingTask={editingTask}
              onCancelEdit={() => setEditingTask(null)}
            />
          </div>

          <div className="right-panel">
            <div className="right-panel-header">
              <h2>Tasks</h2>
              <div className="sort-controls">
                <label htmlFor="sort-select">Sort by:</label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="priority">Priority</option>
                  <option value="date">Date</option>
                </select>
              </div>
            </div>

            <FilterBar
              filter={filter}
              setFilter={setFilter}
              search={search}
              setSearch={setSearch}
            />

            {loading && <p className="loading">Loading tasks...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && (
              <TaskList
                tasks={sortTasks(tasks)}
                onEdit={setEditingTask}
                onDelete={handleDelete}
                onToggleComplete={handleToggleComplete}
              />
            )}
          </div>
        </div>
      )}

      {!isLoggedIn && error && <p className="error">{error}</p>}
    </div>
  );
}

export default App;
