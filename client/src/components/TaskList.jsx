function TaskList({ tasks, onEdit, onDelete, onToggleStatus, isLoading }) {
  if (isLoading) {
    return <div className="card empty-state">Loading tasks...</div>;
  }

  if (!tasks.length) {
    return (
      <div className="card empty-state">
        <h3>No tasks yet</h3>
        <p className="muted">Add your first task to get started.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article
          key={task.id}
          className={`card task-item ${task.status === "completed" ? "done" : ""}`}
        >
          <div className="task-top">
            <div>
              <span className={`status-pill ${task.status}`}>{task.status}</span>
              <h3>{task.title}</h3>
            </div>

            <label className="toggle-row">
              <input
                type="checkbox"
                checked={task.status === "completed"}
                onChange={() => onToggleStatus(task)}
              />
              <span>Done</span>
            </label>
          </div>

          <p className="task-description">
            {task.description || "No description provided."}
          </p>

          <div className="task-footer">
            <small>
              Created {new Date(task.createdAt).toLocaleString()}
            </small>

            <div className="task-actions">
              <button className="ghost-button" onClick={() => onEdit(task)}>
                Edit
              </button>
              <button className="danger-button" onClick={() => onDelete(task.id)}>
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default TaskList;
