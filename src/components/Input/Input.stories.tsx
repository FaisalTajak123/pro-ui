/**
 * Storybook stories for Input component.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input } from './Input';

const searchIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m21 21-4.35-4.35" />
    <circle cx="11" cy="11" r="6" strokeWidth="2" />
  </svg>
);

const actionIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m12 5 7 7-7 7" />
  </svg>
);

const meta = {
  component: Input,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A generic text input with optional adornments for search and utility affordances.',
      },
    },
  },
  args: {
    placeholder: 'Search cases, reports...',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Visual size variant',
      table: { defaultValue: { summary: 'md' } },
    },
    leadingAdornment: {
      control: false,
    },
    trailingAdornment: {
      control: false,
    },
    inputClassName: {
      control: false,
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLeadingAdornment: Story = {
  args: {
    leadingAdornment: searchIcon,
  },
};

export const WithTrailingAdornment: Story = {
  args: {
    trailingAdornment: actionIcon,
  },
};

export const FullSearchField: Story = {
  args: {
    leadingAdornment: searchIcon,
    trailingAdornment: actionIcon,
    placeholder: 'Search dashboard content',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    leadingAdornment: searchIcon,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: 'Unavailable during maintenance',
  },
};
