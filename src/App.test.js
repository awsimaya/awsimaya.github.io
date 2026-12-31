import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders site navigation home link', () => {
  render(<App />);
  const homeLink = screen.getByRole('link', { name: 'Home' });
  expect(homeLink).toBeInTheDocument();
});
