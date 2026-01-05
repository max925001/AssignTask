import { useSelector } from 'react-redux';
import { selectFilteredTasks } from '../../features/tasks/tasksSelectors.js';
import TaskItem from '../TaskItem/TaskItem.jsx';

const TaskList = () => {
  const tasks = useSelector(selectFilteredTasks);
  const loading = useSelector((state) => state.tasks.loading);

  if (loading) return <p className="text-center">Loading...</p>;
  if (tasks.length === 0) return <p className="text-center text-(--text-secondary)">No tasks found.</p>;

  return (
    <ul className="space-y-4">
      {tasks.map((task, index) => (
        <TaskItem key={task.id} task={task} serial={index + 1} />
      ))}
    </ul>
  );
};

export default TaskList;