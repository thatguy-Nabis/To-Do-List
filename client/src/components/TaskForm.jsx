import { useEffect, useState } from "react";

const emptyTask = {
  title: "",
  description: "",
  status: "pending",
};

function TaskForm({ onSubmit, editingTask, onCancel, isSaving }) {
  const [formData, setFormData] = useState(emptyTask);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        status: editingTask.status,
      });
    } else {
      setFormData(emptyTask);
    }
  }, [editingTask]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(formData);
    if (!editingTask) {
      setFormData(emptyTask);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div className="form-header">
        <div>
          <h2>{editingTask ? "Edit task" : "Add a task"}</h2>
          <p className="muted">
            {editingTask
              ? "Update the task details below."
              : "Create a new task and track its progress."}
          </p>
        </div>
        {editingTask && (
          <button className="ghost-button" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      <label>
        Title
        <input
          name="title"
          type="text"
          placeholder="Finish backend routes"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          rows="4"
          placeholder="Add any notes about this task"
          value={formData.description}
          onChange={handleChange}
        />
      </label>

      <label>
        Status
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </label>

      <button className="primary-button" type="submit" disabled={isSaving}>
        {isSaving ? "Saving..." : editingTask ? "Update task" : "Add task"}
      </button>
    </form>
  );
}

export default TaskForm;
