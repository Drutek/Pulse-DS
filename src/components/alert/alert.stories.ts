import type { Meta, StoryObj } from "@storybook/web-components";
import "./alert";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-alert",
  title: "Global/Alert",
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () =>
    html`<pulse-alert>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut iaculis arcu
      nulla, id mollis leo fringilla at. Curabitur ac eros arcu. Maecenas
      ultricies sit amet velit id tincidunt. Aliquam accumsan leo euismod
      pulvinar sodales. Fusce porta nunc quam, sit amet mattis nisi iaculis a.
      Nunc bibendum tortor ut mauris volutpat pellentesque.
    </pulse-alert>`,
};

export const Success: Story = {
  render: () =>
    html`<pulse-alert variant="success">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut iaculis arcu
      nulla, id mollis leo fringilla at. Curabitur ac eros arcu. Maecenas
      ultricies sit amet velit id tincidunt. Aliquam accumsan leo euismod
      pulvinar sodales. Fusce porta nunc quam, sit amet mattis nisi iaculis a.
      Nunc bibendum tortor ut mauris volutpat pellentesque.
    </pulse-alert>`,
};

export const Error: Story = {
  render: () =>
    html`<pulse-alert variant="error">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut iaculis arcu
      nulla, id mollis leo fringilla at. Curabitur ac eros arcu. Maecenas
      ultricies sit amet velit id tincidunt. Aliquam accumsan leo euismod
      pulvinar sodales. Fusce porta nunc quam, sit amet mattis nisi iaculis a.
      Nunc bibendum tortor ut mauris volutpat pellentesque.
    </pulse-alert>`,
};
