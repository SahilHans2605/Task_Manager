function TaskItem({ task, onEdit, onDelete, onToggleComplete }) {
  const priorityClass = `priority ${task.priority?.toLowerCase()}`;

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-main">
        <h3>{task.title}</h3>
        {task.collaboratorEmail && (
          <p className="collaborator-info">
            👥 Shared with: <strong>{task.collaboratorEmail}</strong>
          </p>
        )}
        <p>{task.description || 'No description'}</p>

        <div className="meta">
          <span className={priorityClass}>{task.priority}</span>
          <span>
            Deadline: {task.deadline ? new Date(task.deadline).toLocaleString() : 'Not set'}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button onClick={() => onToggleComplete(task)}>
          {task.completed ? 'Mark Pending' : 'Mark Completed'}
        </button>
        <button className="secondary" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
