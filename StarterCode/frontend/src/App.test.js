import { render, screen } from '@testing-library/react';
import App from './App';

test('renders product list page', () => {
  render(<App />);
  const pageTitle = screen.getByText(/Product List/i);
  expect(pageTitle).toBeInTheDocument();
});
