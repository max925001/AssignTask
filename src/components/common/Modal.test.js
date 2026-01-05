import { render, screen, fireEvent } from '@testing-library/react';
import Modal from './Modal.jsx';

describe('Modal Component', () => {
  test('does not render when isOpen is false', () => {
    render(
      <Modal isOpen={false} title="Test Modal">
        <p>Modal Content</p>
      </Modal>
    );

    expect(screen.queryByText('Test Modal')).toBeNull();
    expect(screen.queryByText('Modal Content')).toBeNull();
  });

  test('renders modal when isOpen is true', () => {
    render(
      <Modal isOpen={true} title="Test Modal">
        <p>Modal Content</p>
      </Modal>
    );

    expect(screen.getByText('Test Modal')).toBeInTheDocument();
    expect(screen.getByText('Modal Content')).toBeInTheDocument();
    expect(screen.getByText('Cancel')).toBeInTheDocument();
  });

  test('calls onClose when Cancel button is clicked', () => {
    const onCloseMock = jest.fn();

    render(
      <Modal isOpen={true} title="Test Modal" onClose={onCloseMock}>
        <p>Modal Content</p>
      </Modal>
    );

    fireEvent.click(screen.getByText('Cancel'));
    expect(onCloseMock).toHaveBeenCalledTimes(1);
  });

  test('renders children correctly', () => {
    render(
      <Modal isOpen={true} title="Children Test">
        <div data-testid="custom-child">Hello Modal</div>
      </Modal>
    );

    expect(screen.getByTestId('custom-child')).toBeInTheDocument();
  });
});
