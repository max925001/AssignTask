import { render, screen, fireEvent } from '@testing-library/react';
import { useDispatch, useSelector } from 'react-redux';
import TaskForm from './TaskForm.jsx';

// ✅ mock redux hooks
jest.mock('react-redux', () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

// ✅ mock task actions (prevents uuid import)
jest.mock('../../features/tasks/tasksSlice.js', () => ({
  addTask: jest.fn((payload) => ({
    type: 'tasks/addTask',
    payload,
  })),
  updateTask: jest.fn((payload) => ({
    type: 'tasks/updateTask',
    payload,
  })),
}));

import { addTask, updateTask } from '../../features/tasks/tasksSlice.js';

describe('TaskForm component', () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    useDispatch.mockReturnValue(mockDispatch);
    useSelector.mockImplementation((selectorFn) =>
      selectorFn({
        tasks: { editingTask: null },
      })
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders add task form', () => {
    render(<TaskForm />);

    expect(screen.getByPlaceholderText('Enter task title')).toBeInTheDocument();
    expect(screen.getByText('Add Task')).toBeInTheDocument();
  });

  test('dispatches addTask on valid submit', () => {
    render(<TaskForm />);

    fireEvent.change(screen.getByPlaceholderText('Enter task title'), {
      target: { value: 'New Task' },
    });

    fireEvent.click(screen.getByText('Add Task'));

    expect(addTask).toHaveBeenCalledWith({
      title: 'New Task',
      status: 'Pending',
    });

    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'tasks/addTask' })
    );
  });

  test('shows error for invalid title', () => {
    render(<TaskForm />);

    fireEvent.change(screen.getByPlaceholderText('Enter task title'), {
      target: { value: 'ab' },
    });

    fireEvent.click(screen.getByText('Add Task'));

    expect(
      screen.getByText(/at least 3 characters/i)
    ).toBeInTheDocument();

    expect(mockDispatch).not.toHaveBeenCalled();
  });

  test('dispatches updateTask when editingTask exists', () => {
    useSelector.mockImplementation((selectorFn) =>
      selectorFn({
        tasks: {
          editingTask: { id: '1', title: 'Old Task' },
        },
      })
    );

    render(<TaskForm />);

    fireEvent.change(screen.getByPlaceholderText('Enter task title'), {
      target: { value: 'Updated Task' },
    });

    fireEvent.click(screen.getByText('Update Task'));

    expect(updateTask).toHaveBeenCalledWith({
      id: '1',
      title: 'Updated Task',
    });
  });
});
