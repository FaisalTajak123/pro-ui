/**
 * Storybook stories for Badge component.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './Badge';

const meta = {
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A compact badge for counts, statuses, and lightweight labels.',
      },
    },
  },
  args: {
    children: '4 cases',
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ['neutral', 'primary', 'secondary', 'accent', 'success', 'warning', 'error', 'outline', 'soft'],
      table: { defaultValue: { summary: 'neutral' } },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      table: { defaultValue: { summary: 'md' } },
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Soft: Story = {
  args: {
    tone: 'soft',
  },
};

export const Success: Story = {
  args: {
    tone: 'success',
    children: 'Updated',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: '12 Cases',
  },
};
