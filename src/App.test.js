import { render, screen } from '@testing-library/react';
import App from './App';

test('renders store name', () => {
  render(<App />);
  const storeElement = screen.getByText(/Sharma Kirana Store/i);
  expect(storeElement).toBeInTheDocument();
});
