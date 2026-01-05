import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import App from '../App.jsx';

// mock reducers only (NO uuid import)
const mockStore = configureStore({
  reducer: {
    tasks: () => ({
      tasks: [],
      editingTask: null,
    }),
    filters: () => ({
      status: 'All',
      search: '',
    }),
  },
});

test('renders app without crashing', () => {
  render(
    <Provider store={mockStore}>
      <App />
    </Provider>
  );

  // optional sanity assertion
  expect(screen.getByText(/task/i)).toBeInTheDocument();
});
