/**
 * Unit tests for Input component.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Input } from './Input';

describe('Input', () => {
  it('renders a textbox with the provided placeholder', () => {
    render(<Input placeholder="Search cases" />);
    expect(screen.getByPlaceholderText('Search cases')).toBeInTheDocument();
  });

  it('renders leading and trailing adornments', () => {
    render(
      <Input
        placeholder="Search cases"
        leadingAdornment={<span>left</span>}
        trailingAdornment={<span>right</span>}
      />,
    );

    expect(screen.getByText('left')).toBeInTheDocument();
    expect(screen.getByText('right')).toBeInTheDocument();
  });

  it('applies className to the wrapper and inputClassName to the input', () => {
    render(
      <Input
        placeholder="Styled input"
        className="wrapper-class"
        inputClassName="input-class"
      />,
    );

    const input = screen.getByPlaceholderText('Styled input');
    expect(input.parentElement).toHaveClass('wrapper-class');
    expect(input).toHaveClass('input-class');
  });

  it('forwards refs to the native input element', () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input ref={ref} placeholder="Ref target" />);
    expect(ref.current).toBe(screen.getByPlaceholderText('Ref target'));
  });

  it('respects the disabled state', () => {
    render(<Input placeholder="Disabled input" disabled />);
    expect(screen.getByPlaceholderText('Disabled input')).toBeDisabled();
  });

  it('calls onChange when the value changes', () => {
    const handleChange = vi.fn();
    render(<Input aria-label="Search" onChange={handleChange} />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Search' }), {
      target: { value: 'Bella' },
    });

    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});
