/**
 * Unit tests for Badge component.
 */
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { Badge } from './Badge';

describe('Badge', () => {
  it('renders its content', () => {
    render(<Badge>4 cases</Badge>);
    expect(screen.getByText('4 cases')).toBeInTheDocument();
  });

  it('applies the requested variants', () => {
    render(
      <Badge data-testid="badge" tone="soft" size="lg">
        Soft badge
      </Badge>,
    );

    expect(screen.getByTestId('badge')).toHaveClass('bg-base-200', 'badge-lg');
  });

  it('merges className overrides', () => {
    render(
      <Badge data-testid="badge" className="custom-badge">
        Styled badge
      </Badge>,
    );

    expect(screen.getByTestId('badge')).toHaveClass('custom-badge');
  });

  it('forwards refs to the root span element', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Badge ref={ref}>Ref badge</Badge>);
    expect(ref.current).toBe(screen.getByText('Ref badge'));
  });
});
