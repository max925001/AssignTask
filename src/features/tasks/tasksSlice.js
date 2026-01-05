import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { getTasksFromLocalStorage, saveTasksToLocalStorage } from '../../utils/localStorage.js';

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  try {
    return getTasksFromLocalStorage();
  } catch (error) {
    throw new Error('Failed to load tasks from storage.');
  }
});

export const addTask = createAsyncThunk('tasks/addTask', async (task) => {
  const newTask = { ...task, id: uuidv4() };
  const tasks = getTasksFromLocalStorage();
  const updatedTasks = [...tasks, newTask];
  saveTasksToLocalStorage(updatedTasks);
  return newTask;
});

export const updateTask = createAsyncThunk('tasks/updateTask', async ({ id, title }) => {
  const tasks = getTasksFromLocalStorage();
  const updatedTasks = tasks.map((t) => (t.id === id ? { ...t, title } : t));
  saveTasksToLocalStorage(updatedTasks);
  return { id, title };
});

export const deleteTask = createAsyncThunk('tasks/deleteTask', async (id) => {
  const tasks = getTasksFromLocalStorage();
  const updatedTasks = tasks.filter((t) => t.id !== id);
  saveTasksToLocalStorage(updatedTasks);
  return id;
});

export const toggleStatus = createAsyncThunk('tasks/toggleStatus', async (id) => {
  const tasks = getTasksFromLocalStorage();
  const updatedTasks = tasks.map((t) =>
    t.id === id ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } : t
  );
  saveTasksToLocalStorage(updatedTasks);
  return id;
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: { tasks: [], loading: false, error: null, editingTask: null },
  reducers: {
    startEditing: (state, action) => {
      state.editingTask = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => { state.loading = true; })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) state.tasks[index].title = action.payload.title;
        state.editingTask = null;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((t) => t.id === action.payload);
        if (index !== -1) {
          state.tasks[index].status = state.tasks[index].status === 'Completed' ? 'Pending' : 'Completed';
        }
      });
  },
});

export const { startEditing } = tasksSlice.actions;
export default tasksSlice.reducer;