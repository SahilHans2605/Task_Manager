import { useEffect, useState } from 'react';

const defaultForm = {
  title: '',
  description: '',
  priority: 'MEDIUM',
  deadline: '',
  isCollaborative: false,
  collaboratorEmail: ''
};

function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || '',
        description: editingTask.description || '',
        priority: editingTask.priority || 'MEDIUM',
        deadline: editingTask.deadline ? editingTask.deadline.slice(0, 16) : '',
        isCollaborative: !!editingTask.collaboratorEmail,
        collaboratorEmail: editingTask.collaboratorEmail || ''
      });
    } else {
      setForm(defaultForm);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      deadline: form.deadline || null,
      collaboratorEmail: form.isCollaborative ? form.collaboratorEmail.trim() : null
    };

    if (!payload.title) {
      return;
    }

    if (form.isCollaborative && !payload.collaboratorEmail) {
      alert('Please enter collaborator email');
      return;
    }

    await onSubmit(payload);

    if (!editingTask) {
      setForm(defaultForm);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{editingTask ? 'Edit Task' : 'Add Task'}</h2>

      <input
        name="title"
        placeholder="Task title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Task description"
        value={form.description}
        onChange={handleChange}
        rows={3}
      />

      <div className="row">
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>

        <input
          type="datetime-local"
          name="deadline"
          value={form.deadline}
          onChange={handleChange}
        />
      </div>

      <div className="collaboration-section">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="isCollaborative"
            checked={form.isCollaborative}
            onChange={handleChange}
          />
          <span>Share with collaborator</span>
        </label>

        {form.isCollaborative && (
          <input
            type="email"
            name="collaboratorEmail"
            placeholder="Collaborator's email address"
            value={form.collaboratorEmail}
            onChange={handleChange}
            required={form.isCollaborative}
          />
        )}
      </div>

      <div className="row">
        <button type="submit">{editingTask ? 'Update Task' : 'Add Task'}</button>
        {editingTask && (
          <button type="button" className="secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
