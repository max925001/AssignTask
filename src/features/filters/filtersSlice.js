import { createSlice } from '@reduxjs/toolkit';

const initialState = { status: 'All', search: '' };

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.status = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload.toLowerCase();
    },
  },
});

export const { setFilter, setSearch } = filtersSlice.actions;
export default filtersSlice.reducer;