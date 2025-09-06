import { render, screen, fireEvent } from '@testing-library/react';
import HomePage from '../../src/pages/HomePage';



describe('HomePage', () => {
  test('renders Vite + React heading', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { name: /Vite \+ React/i })).toBeInTheDocument();
  });

  test('increments count on button click', () => {
    render(<HomePage />);
    const button = screen.getByRole('button', { name: /count is 0/i });
    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    expect(screen.getByRole('button', { name: /count is 1/i })).toBeInTheDocument();
  });
});
