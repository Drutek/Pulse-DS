import type { Meta, StoryObj } from "@storybook/web-components";
import "./badge";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-badge",
  title: "Data Display/Badge",
};

export default meta;

type Story = StoryObj;

export const Info: Story = {
  render: () => html`<pulse-badge variant="info">Badge</pulse-badge>`,
};

export const Success: Story = {
  render: () => html`<pulse-badge variant="success">Badge</pulse-badge>`,
};

export const Warning: Story = {
  render: () => html`<pulse-badge variant="warning">Badge</pulse-badge>`,
};

export const Danger: Story = {
  render: () => html`<pulse-badge variant="danger">Badge</pulse-badge>`,
};
