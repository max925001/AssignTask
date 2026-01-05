import { render, screen, fireEvent } from '@testing-library/react';
import { useDispatch } from 'react-redux';
import SearchInput from './SearchInput.jsx';
import { setSearch } from '../../features/filters/filtersSlice.js';

// mock react-redux
jest.mock('react-redux', () => ({
  useDispatch: jest.fn(),
}));

describe('SearchInput component', () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.useFakeTimers();
    useDispatch.mockReturnValue(mockDispatch);
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
  });

  test('renders search input', () => {
    render(<SearchInput />);
    expect(
      screen.getByPlaceholderText('Search tasks...')
    ).toBeInTheDocument();
  });

  test('debounces and dispatches search', () => {
    render(<SearchInput />);

    fireEvent.change(screen.getByPlaceholderText('Search tasks...'), {
      target: { value: 'test' },
    });

    // ⏱ advance debounce time
    jest.advanceTimersByTime(300);

    expect(mockDispatch).toHaveBeenCalledWith(setSearch('test'));
  });
});
