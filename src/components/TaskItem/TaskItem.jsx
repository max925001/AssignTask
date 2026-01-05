import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, toggleStatus, updateTask } from '../../features/tasks/tasksSlice.js';
import Button from '../common/Button.jsx';

const TaskItem = ({ task, serial }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const handleUpdate = () => {
    if (!editedTitle.trim() || editedTitle.length < 3) {
      setError('Title must be at least 3 characters.');
      return;
    }
    setError('');
    dispatch(updateTask({ id: task.id, title: editedTitle }));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedTitle(task.title);
    setError('');
  };

  return (
    <li className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-(--bg-secondary) rounded-md shadow">
      <div className="grow w-full min-w-0">  {/* min-w-0 is key for flex children to shrink */}
        <div className="flex items-center gap-2 wrap-break-words">  {/* break-words for long strings */}
          <span className="text-sm font-bold text-(--text-secondary) shrink-0">{serial}.</span>
          {isEditing ? (
            <div className="grow min-w-0">
              <textarea
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="w-full p-2 border rounded-md border-(--border) bg-(--bg-primary) text-(--text-primary) resize-none overflow-hidden"
                rows={1}
                autoFocus
                onInput={(e) => {
                  // Auto-grow height as user types
                  e.target.style.height = 'auto';
                  e.target.style.height = `${e.target.scrollHeight}px`;
                }}
              />
              {error && <p className="text-(--accent-danger) text-sm mt-1">{error}</p>}
            </div>
          ) : (
            <h3 className="font-semibold break-all word-break-break-word grow min-w-0">
              {task.title}
            </h3>
          )}
        </div>
        <span
          className={`text-sm ${
            task.status === 'Completed' ? 'text-(--accent-success)' : 'text-(--accent-warning)'
          }`}
        >
          {task.status}
        </span>
      </div>
      <div className="flex gap-2 w-full sm:w-auto justify-end mt-2 sm:mt-0 flex-wrap">
        {isEditing ? (
          <>
            <Button onClick={handleUpdate} size="small">Update</Button>
            <Button onClick={handleCancel} size="small" variant="danger">Cancel</Button>
          </>
        ) : (
          <Button onClick={() => setIsEditing(true)} size="small">Edit</Button>
        )}
        <Button onClick={() => dispatch(deleteTask(task.id))} size="small" variant="danger">Delete</Button>
        <Button
          onClick={() => dispatch(toggleStatus(task.id))}
          size="small"
          variant={task.status === 'Completed' ? 'warning' : 'success'}
        >
          {task.status === 'Completed' ? 'Mark Pending' : 'Mark Complete'}
        </Button>
      </div>
    </li>
  );
};

export default TaskItem;