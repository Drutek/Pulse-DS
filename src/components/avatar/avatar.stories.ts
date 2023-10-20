import type { Meta, StoryObj } from "@storybook/web-components";
import "./avatar";
import imageURL from "./assets/suzie.png";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-avatar",
  title: "Global/Avatar",
};

export default meta;

type Story = StoryObj;

export const Small: Story = {
  render: () =>
    html`<pulse-avatar
      variant="primary"
      src="${imageURL}"
      size="small"
    ></pulse-avatar>`,
};

export const Medium: Story = {
  render: () =>
    html`<pulse-avatar
      variant="primary"
      src="${imageURL}"
      size="medium"
    ></pulse-avatar>`,
};

export const Large: Story = {
  render: () =>
    html`<pulse-avatar
      variant="primary"
      src="${imageURL}"
      size="large"
    ></pulse-avatar>`,
};
