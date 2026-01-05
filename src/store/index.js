import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from '../features/tasks/tasksSlice.js';
import filtersReducer from '../features/filters/filtersSlice.js';
import themeReducer from '../features/theme/themeSlice.js';

const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    filters: filtersReducer,
    theme: themeReducer,
  },
});

export default store;