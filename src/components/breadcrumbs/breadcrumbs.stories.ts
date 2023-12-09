import type { Meta, StoryObj } from "@storybook/web-components";
import "./breadcrumbs";
import "../breadcrumb/breadcrumb";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-breadcrumbs",
  title: "Navigation/Breadcrumbs",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-breadcrumbs variant="primary">
      <pulse-breadcrumb href="/">Home</pulse-breadcrumb>
      <pulse-breadcrumb href="/library">Library</pulse-breadcrumb>
      <pulse-breadcrumb active>Data</pulse-breadcrumb>
    </pulse-breadcrumbs>`,
};
