import { useState } from "react";

export default function TaskItem({ task, toggleComplete, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleEdit = () => {
    if (newText.trim() === "") return;
    editTask(task.id, newText);
    setIsEditing(false);
  };

  return (
<div className={`task-item ${task.completed ? "task-completed" : ""}`}>
  <div className="task-left">
    <input
      type="checkbox"
      checked={task.completed}
      onChange={() => toggleComplete(task.id)}
    />

    {isEditing ? (
      <input
        className="edit-input"
        value={newText}
        onChange={(e) => setNewText(e.target.value)}
      />
    ) : (
<span className={task.completed ? "task-completed-text" : ""}>
  {task.text}
</span>
    )}
  </div>

  <div className="task-actions">
    {isEditing ? (
      <button className="save" onClick={handleEdit}>Save</button>
    ) : (
      <button className="edit" onClick={() => setIsEditing(true)}>Edit</button>
    )}

    <button className="delete" onClick={() => deleteTask(task.id)}>
      Delete
    </button>
  </div>
</div>

  );
}
