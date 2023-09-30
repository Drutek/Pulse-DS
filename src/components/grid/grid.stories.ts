import type { Meta, StoryObj } from "@storybook/web-components";
import "./grid";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-grid",
  title: "Layout & Containers/Grid",
};

export default meta;

type Story = StoryObj;

export const OneUp: Story = {
  render: () =>
    html`<pulse-grid variant="1up">
      <div>1</div>
    </pulse-grid>`,
};

export const TwoUp: Story = {
  render: () =>
    html`<pulse-grid variant="2up">
      <div>1</div>
      <div>2</div>
    </pulse-grid>`,
};

export const ThreeUp: Story = {
  render: () =>
    html`<pulse-grid variant="3up">
      <div>1</div>
      <div>2</div>
      <div>3</div>
    </pulse-grid>`,
};

export const Compact: Story = {
  render: () =>
    html`<pulse-grid variant="3up" compact>
      <div>1</div>
      <div>2</div>
      <div>3</div>
    </pulse-grid>`,
};
