/**
 * Storybook stories for Card component.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card } from './Card';

const meta = {
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible surface container for grouped content, dashboard tiles, and neutral panels.',
      },
    },
  },
  args: {
    children: 'Reusable surface content',
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ['default', 'subtle', 'strong'],
      table: { defaultValue: { summary: 'default' } },
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
      table: { defaultValue: { summary: 'md' } },
    },
    radius: {
      control: 'select',
      options: ['md', 'lg'],
      table: { defaultValue: { summary: 'lg' } },
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Subtle: Story = {
  args: {
    tone: 'subtle',
  },
};

export const Strong: Story = {
  args: {
    tone: 'strong',
  },
};

export const PaddedPanel: Story = {
  render: () => (
    <Card className="max-w-md">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-base-content/60">
        Upcoming cases
      </p>
      <h3 className="mt-3 text-2xl font-bold">3 scheduled this week</h3>
      <p className="mt-2 text-sm text-base-content/65">
        Use this surface for grouped dashboard information or content previews.
      </p>
    </Card>
  ),
};
