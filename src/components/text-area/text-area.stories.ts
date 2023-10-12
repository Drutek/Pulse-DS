import type { Meta, StoryObj } from "@storybook/web-components";
import "./text-area";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-text-area",
  title: "Form/Text Area",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () => html`<pulse-text-area variant="primary"></pulse-text-area>`,
};
