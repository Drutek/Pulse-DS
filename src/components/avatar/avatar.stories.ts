import type { Meta, StoryObj } from "@storybook/web-components";
import "./avatar";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-avatar",
  title: "Global/Avatar",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () => html`<pulse-avatar variant="primary"></pulse-avatar>`,
};
