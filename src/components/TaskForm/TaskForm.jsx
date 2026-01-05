import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, updateTask } from '../../features/tasks/tasksSlice.js';
import Button from '../common/Button.jsx';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const editingTask = useSelector((state) => state.tasks.editingTask);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || title.length < 3) {
      setError('Title is required and must be at least 3 characters.');
      return;
    }
    setError('');
    if (editingTask) {
      dispatch(updateTask({ id: editingTask.id, title }));
    } else {
      dispatch(addTask({ title, status: 'Pending' }));
    }
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-full md:w-1/2">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task title"
        className="p-2 border rounded-md border-(--border) bg-(--bg-primary) text-(--text-primary)"
      />
      {error && <p className="text-(--accent-danger) text-sm">{error}</p>}
      <Button type="submit">{editingTask ? 'Update Task' : 'Add Task'}</Button>
    </form>
  );
};

export default TaskForm;