/**
 * Storybook stories for Button component
 */
import { fn, expect } from 'storybook/test';

import { Button } from './Button';

import type { Meta, StoryObj } from '@storybook/react-vite';

/**
 * Primary UI button component with multiple variants, sizes, and states.
 * Supports loading indicators, disabled state, and various visual styles.
 */
const meta = {
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile button component built with DaisyUI.',
      },
    },
  },
  // 👇 Use fn() for spying on callbacks (Storybook 10 best practice)
  args: {
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'accent',
        'info',
        'success',
        'warning',
        'error',
        'ghost',
        'link',
        'outline',
        'neutral',
      ],
      description: 'Visual style variant',
      table: { defaultValue: { summary: 'primary' } },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg'],
      description: 'Button size',
      table: { defaultValue: { summary: 'md' } },
    },
    shape: {
      control: 'select',
      options: ['default', 'wide', 'block', 'circle', 'square'],
      description: 'Button shape modifier',
    },
    loading: {
      control: 'boolean',
      description: 'Show loading spinner',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the button',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Button',
    variant: 'secondary',
  },
};

export const Accent: Story = {
  args: {
    children: 'Button',
    variant: 'accent',
  },
};

export const Success: Story = {
  args: {
    children: 'Button',
    variant: 'success',
  },
};

export const Warning: Story = {
  args: {
    children: 'Button',
    variant: 'warning',
  },
};

export const Error: Story = {
  args: {
    children: 'Button',
    variant: 'error',
  },
};

export const Ghost: Story = {
  args: {
    children: 'Button',
    variant: 'ghost',
  },
};

export const Link: Story = {
  args: {
    children: 'Button',
    variant: 'link',
  },
};

export const Outline: Story = {
  args: {
    children: 'Button',
    variant: 'outline',
  },
};

export const Small: Story = {
  args: {
    children: 'Small Button',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    children: 'Large Button',
    size: 'lg',
  },
};

export const Loading: Story = {
  args: {
    children: 'Loading',
    loading: true,
  },
};

export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
  },
  // 👇 Test that disabled button is properly accessible
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Disabled' });
    await expect(button).toBeDisabled();
  },
};

// 👇 Interaction test: Click behavior
export const ClickInteraction: Story = {
  args: {
    children: 'Click me',
    variant: 'primary',
  },
  play: async ({ canvas, args, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Click me' });

    // Simulate user click
    await userEvent.click(button);

    // Assert the callback was called
    await expect(args.onClick).toHaveBeenCalled();
  },
};

// 👇 Interaction test: Keyboard navigation
export const KeyboardNavigation: Story = {
  args: {
    children: 'Press Enter',
    variant: 'primary',
  },
  play: async ({ canvas, args, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Press Enter' });

    // Tab to focus
    await userEvent.tab();
    await expect(button).toHaveFocus();

    // Press Enter to activate
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalled();
  },
};

// 👇 Interaction test: Disabled doesn't trigger onClick
export const DisabledNoClick: Story = {
  args: {
    children: 'Cannot click',
    disabled: true,
  },
  play: async ({ canvas, args, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Cannot click' });

    // Try to click disabled button
    await userEvent.click(button);

    // onClick should NOT have been called
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Wide: Story = {
  args: {
    children: 'Wide Button',
    shape: 'wide',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="accent">Accent</Button>
      <Button variant="info">Info</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="error">Error</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="neutral">Neutral</Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
