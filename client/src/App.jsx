import { useEffect, useState } from "react";
import {
  createTask,
  deleteTask,
  fetchTasks,
  loginUser,
  signupUser,
  updateTask,
} from "./api";
import AuthForm from "./components/AuthForm";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const TOKEN_KEY = "todo_token";
const USER_KEY = "todo_user";

function App() {
  const [authMode, setAuthMode] = useState("login");
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY) || "");
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(USER_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [isTasksLoading, setIsTasksLoading] = useState(false);
  const [isSavingTask, setIsSavingTask] = useState(false);

  useEffect(() => {
    if (!token) {
      setTasks([]);
      return;
    }

    loadTasks();
  }, [token]);

  const loadTasks = async () => {
    try {
      setIsTasksLoading(true);
      setError("");
      const data = await fetchTasks(token);
      setTasks(data);
    } catch (err) {
      setError(err.message);
      if (err.message.toLowerCase().includes("token")) {
        handleLogout();
      }
    } finally {
      setIsTasksLoading(false);
    }
  };

  const handleAuth = async (payload) => {
    try {
      setIsAuthLoading(true);
      setError("");
      setMessage("");

      const response =
        authMode === "signup" ? await signupUser(payload) : await loginUser(payload);

      localStorage.setItem(TOKEN_KEY, response.token);
      localStorage.setItem(USER_KEY, JSON.stringify(response.user));
      setToken(response.token);
      setUser(response.user);
      setMessage(response.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleTaskSubmit = async (formData) => {
    try {
      setIsSavingTask(true);
      setError("");
      setMessage("");

      if (editingTask) {
        const updatedTask = await updateTask(token, editingTask.id, formData);
        setTasks((prev) =>
          prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
        );
        setEditingTask(null);
        setMessage("Task updated successfully");
      } else {
        const newTask = await createTask(token, formData);
        setTasks((prev) => [newTask, ...prev]);
        setMessage("Task created successfully");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSavingTask(false);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      setError("");
      setMessage("");
      await deleteTask(token, taskId);
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
      if (editingTask?.id === taskId) {
        setEditingTask(null);
      }
      setMessage("Task deleted successfully");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleStatus = async (task) => {
    const nextStatus = task.status === "completed" ? "pending" : "completed";

    try {
      setError("");
      const updatedTask = await updateTask(token, task.id, {
        ...task,
        status: nextStatus,
      });

      setTasks((prev) =>
        prev.map((item) => (item.id === updatedTask.id ? updatedTask : item))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken("");
    setUser(null);
    setTasks([]);
    setEditingTask(null);
    setMessage("Logged out");
  };

  if (!token || !user) {
    return (
      <main className="page-shell">
        <section className="hero-card">
          <div className="hero-copy">
            <span className="eyebrow">MERN Stack Project</span>
            <h1>To-Do List with Authentication</h1>
            <p>
              Practice full-stack basics with React, Express, MongoDB, and JWT
              auth in one small project.
            </p>

            <div className="auth-switch">
              <button
                className={authMode === "login" ? "tab active" : "tab"}
                onClick={() => setAuthMode("login")}
              >
                Login
              </button>
              <button
                className={authMode === "signup" ? "tab active" : "tab"}
                onClick={() => setAuthMode("signup")}
              >
                Sign up
              </button>
            </div>

            {error && <p className="alert error">{error}</p>}
            {message && <p className="alert success">{message}</p>}
          </div>

          <AuthForm
            mode={authMode}
            onSubmit={handleAuth}
            isLoading={isAuthLoading}
          />
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="dashboard-header">
        <div>
          <span className="eyebrow">Welcome</span>
          <h1>{user.name}'s tasks</h1>
          <p className="muted">Track what needs doing and mark it complete.</p>
        </div>

        <button className="ghost-button" onClick={handleLogout}>
          Logout
        </button>
      </section>

      {error && <p className="alert error">{error}</p>}
      {message && <p className="alert success">{message}</p>}

      <section className="dashboard-grid">
        <TaskForm
          onSubmit={handleTaskSubmit}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
          isSaving={isSavingTask}
        />

        <TaskList
          tasks={tasks}
          onEdit={setEditingTask}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
          isLoading={isTasksLoading}
        />
      </section>
    </main>
  );
}

export default App;
