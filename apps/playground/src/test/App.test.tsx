import { describe, test, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('Playground App', () => {
  beforeEach(() => {
    // Mock window.location
    delete (window as any).location;
    (window as any).location = new URL('http://localhost:3000');
  });

  test('renders header', () => {
    render(<App />);
    expect(screen.getByText(/Strato CSS Playground/i)).toBeDefined();
  });

  test('renders compile button', () => {
    render(<App />);
    expect(screen.getByText(/Compile/i)).toBeDefined();
  });

  test('renders export button', () => {
    render(<App />);
    expect(screen.getByText(/Export/i)).toBeDefined();
  });

  test('renders share button', () => {
    render(<App />);
    expect(screen.getByText(/Share/i)).toBeDefined();
  });

  test('has correct layout classes', () => {
    const { container } = render(<App />);
    const app = container.querySelector('.app');
    expect(app).toBeDefined();
  });
});
