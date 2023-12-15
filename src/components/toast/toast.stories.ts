import type { Meta, StoryObj } from "@storybook/web-components";
import "./toast";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-toast",
  title: "Interactive/Toast",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-toast variant="primary" title="Email Received"
      >You have received an email from John Doe
    </pulse-toast>`,
};

export const isDismissable: Story = {
  render: () =>
    html`<pulse-toast variant="primary" title="Email Received" isDismissable
      >You have a new email from John Doe
    </pulse-toast>`,
};

export const autoDismiss: Story = {
  render: () =>
    html`<pulse-toast
      variant="primary"
      title="Email Received"
      autoDismiss
      isDismissable
      duration="10000"
      >You have a new email from John Doe
    </pulse-toast>`,
};

export const topLeft: Story = {
  render: () =>
    html`<pulse-toast
      variant="primary"
      title="Email Received"
      autoDismiss
      isDismissable
      position="top-left"
      >You have a new email from John Doe
    </pulse-toast>`,
};

export const topRight: Story = {
  render: () =>
    html`<pulse-toast
      variant="primary"
      title="Email Received"
      autoDismiss
      isDismissable
      position="top-right"
      >You have a new email from John Doe
    </pulse-toast>`,
};

export const bottomLeft: Story = {
  render: () =>
    html`<pulse-toast
      variant="primary"
      title="Email Received"
      autoDismiss
      isDismissable
      position="bottom-left"
      >You have a new email from John Doe
    </pulse-toast>`,
};

export const bottomRight: Story = {
  render: () =>
    html`<pulse-toast
      variant="primary"
      title="Email Received"
      autoDismiss
      isDismissable
      position="bottom-right"
      >You have a new email from John Doe
    </pulse-toast>`,
};

export const staticPosition: Story = {
  render: () =>
    html`<pulse-toast
      variant="primary"
      title="Email Received"
      autoDismiss
      isDismissable
      position="static"
      >You have a new email from John Doe
    </pulse-toast>`,
};
