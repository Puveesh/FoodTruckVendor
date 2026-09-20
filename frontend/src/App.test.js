import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Food Truck Vendor Application title', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/Food Truck Vendor Application/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
