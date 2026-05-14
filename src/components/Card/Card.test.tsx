/**
 * Unit tests for Card component.
 */
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { Card } from './Card';

describe('Card', () => {
  it('renders children content', () => {
    render(<Card>Dashboard block</Card>);
    expect(screen.getByText('Dashboard block')).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    render(
      <Card data-testid="card" tone="subtle" padding="sm" radius="md">
        Variant card
      </Card>,
    );

    expect(screen.getByTestId('card')).toHaveClass('bg-base-200/40', 'p-4', 'rounded-2xl');
  });

  it('merges className overrides', () => {
    render(
      <Card data-testid="card" className="custom-card">
        Styled card
      </Card>,
    );

    expect(screen.getByTestId('card')).toHaveClass('custom-card');
  });

  it('forwards refs to the root element', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Card ref={ref}>Ref card</Card>);
    expect(ref.current).toBe(screen.getByText('Ref card'));
  });
});
