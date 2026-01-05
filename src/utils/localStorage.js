const TASKS_KEY = 'tasks';

export const getTasksFromLocalStorage = () => {
  try {
    const stored = localStorage.getItem(TASKS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('LocalStorage read error:', error);
    return [];
  }
};

export const saveTasksToLocalStorage = (tasks) => {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('LocalStorage write error:', error);
    alert('Failed to save tasks. Storage may be full.');
  }
};