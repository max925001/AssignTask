import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button.jsx';

test('renders button with children', () => {
  render(<Button>Click Me</Button>);
  expect(screen.getByText('Click Me')).toBeInTheDocument();
});

test('calls onClick when clicked', () => {
  const handleClick = jest.fn();
  render(<Button onClick={handleClick}>Click Me</Button>);
  fireEvent.click(screen.getByText('Click Me'));
  expect(handleClick).toHaveBeenCalledTimes(1);
});

test('applies correct variant classes', () => {
  render(<Button variant="danger">Delete</Button>);
  const button = screen.getByText('Delete');
  expect(button).toHaveClass('bg-(--accent-danger)');
});