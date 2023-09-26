// Button.stories.ts

import type { Meta, StoryObj } from '@storybook/web-components';
import './heading';

import { html } from 'lit';

const meta: Meta = {
  component: 'pulse-heading',
};
export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () => html`<pulse-heading primary></pulse-heading>`,
};