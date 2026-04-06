import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Luxora heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/LUXORA/i);
  expect(headingElement).toBeInTheDocument();
});
