/**
 * Unit tests for Avatar component.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders initials from the supplied name', () => {
    render(<Avatar name="Dr Smith" />);
    expect(screen.getByText('DS')).toBeInTheDocument();
  });

  it('renders an image when src is provided', () => {
    render(<Avatar src="avatar.png" alt="Max" />);
    expect(screen.getByRole('img', { name: 'Max' })).toHaveAttribute('src', 'avatar.png');
  });

  it('falls back to initials when the image errors', () => {
    render(<Avatar src="broken.png" alt="Max" name="Max Smith" />);

    const image = screen.getByRole('img', { name: 'Max' });
    fireEvent.error(image);

    expect(screen.getByText('MS')).toBeInTheDocument();
  });

  it('uses the explicit fallback text when provided', () => {
    render(<Avatar fallback="VP" />);
    expect(screen.getByText('VP')).toBeInTheDocument();
  });

  it('merges className overrides and forwards refs', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Avatar ref={ref} data-testid="avatar" className="custom-avatar" name="Ref User" />,
    );

    expect(screen.getByTestId('avatar')).toHaveClass('custom-avatar');
    expect(ref.current).toBe(screen.getByTestId('avatar'));
  });
});
