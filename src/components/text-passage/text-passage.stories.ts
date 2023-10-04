import type { Meta, StoryObj } from "@storybook/web-components";
import "./text-passage";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-text-passage",
  title: "Typography/Text Passage",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-text-passage variant="primary"></pulse-text-passage>`,
};
