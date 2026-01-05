import { render, screen, fireEvent } from '@testing-library/react';
import { useDispatch, useSelector } from 'react-redux';
import Filters from './Filters.jsx';
import { setFilter } from '../../features/filters/filtersSlice.js';

// 👇 mock react-redux
jest.mock('react-redux', () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

describe('Filters component', () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    useDispatch.mockReturnValue(mockDispatch);
    useSelector.mockImplementation((selectorFn) =>
      selectorFn({ filters: { status: 'All' } })
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders filter options', () => {
    render(<Filters />);

    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  test('dispatches setFilter when selection changes', () => {
    render(<Filters />);

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'Completed' },
    });

    expect(mockDispatch).toHaveBeenCalledWith(setFilter('Completed'));
  });
});
