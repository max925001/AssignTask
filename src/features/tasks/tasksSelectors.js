import { createSelector } from '@reduxjs/toolkit';

export const selectTasks = (state) => state.tasks.tasks;
export const selectFilter = (state) => state.filters.status;
export const selectSearch = (state) => state.filters.search;

export const selectFilteredTasks = createSelector(
  [selectTasks, selectFilter, selectSearch],
  (tasks, filter, search) => {
    let filtered = tasks;
    if (filter !== 'All') {
      filtered = filtered.filter((t) => t.status === filter);
    }
    if (search) {
      filtered = filtered.filter((t) => t.title.toLowerCase().includes(search));
    }
    return filtered;
  }
);