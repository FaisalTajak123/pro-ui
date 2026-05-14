/**
 * Storybook stories for Avatar component.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from './Avatar';

const demoAvatar = `data:image/svg+xml;utf8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
    <rect width="80" height="80" rx="24" fill="#d8e4ff" />
    <circle cx="40" cy="30" r="16" fill="#6b7fff" />
    <path d="M18 68c6-12 18-18 22-18s16 6 22 18" fill="#6b7fff" />
  </svg>
`)}`;

const meta = {
  component: Avatar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'An identity primitive that renders an image when available and falls back to initials.',
      },
    },
  },
  args: {
    name: 'Dr Smith',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: { defaultValue: { summary: 'md' } },
    },
    shape: {
      control: 'select',
      options: ['rounded', 'square', 'circle'],
      table: { defaultValue: { summary: 'rounded' } },
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};

export const Image: Story = {
  args: {
    src: demoAvatar,
    alt: 'Max',
    name: 'Max',
  },
};

export const Circle: Story = {
  args: {
    shape: 'circle',
    src: demoAvatar,
    alt: 'Circle avatar',
  },
};

export const LargeFallback: Story = {
  args: {
    size: 'xl',
    fallback: 'VP',
  },
};
