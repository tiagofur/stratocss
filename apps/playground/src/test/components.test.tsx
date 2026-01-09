import { describe, test, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Header } from '../components/Header';
import { useStore } from '../store/useStore';

describe('Header Component', () => {
  beforeEach(() => {
    useStore.getState().reset();
  });

  test('renders logo and title', () => {
    render(<Header />);
    expect(screen.getByText(/Strato CSS Playground/i)).toBeDefined();
  });

  test('renders action buttons', () => {
    render(<Header />);
    expect(screen.getByText(/Compile/i)).toBeDefined();
    expect(screen.getByText(/Export/i)).toBeDefined();
    expect(screen.getByText(/Share/i)).toBeDefined();
  });
});
