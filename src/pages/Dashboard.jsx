import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks } from '../features/tasks/tasksSlice.js';
import TaskForm from '../components/TaskForm/TaskForm.jsx';
import Filters from '../components/Filters/Filters.jsx';
import SearchInput from '../components/SearchInput/SearchInput.jsx';
import TaskList from '../components/TaskList/TaskList.jsx';

const Dashboard = () => {
  const dispatch = useDispatch();
  const error = useSelector((state) => state.tasks.error);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      {error && <p className="text-red-500 text-center">{error}</p>}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <TaskForm />
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <SearchInput />
          <Filters />
        </div>
      </div>
      <TaskList />
    </div>
  );
};

export default Dashboard;