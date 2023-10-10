import type { Meta, StoryObj } from "@storybook/web-components";
import "./alert";
import { html } from "lit";

const meta: Meta = {
  component: "pulse-alert",
  title: "Global/Alert",
};

export default meta;

type Story = StoryObj;

const alertContent = html`Lorem ipsum dolor sit amet, consectetur adipiscing
elit. Ut iaculis arcu nulla, id mollis leo fringilla at. Curabitur ac eros arcu.
Maecenas ultricies sit amet velit id tincidunt. Aliquam accumsan leo euismod
pulvinar sodales. Fusce porta nunc quam, sit amet mattis nisi iaculis a. Nunc
bibendum tortor ut mauris volutpat pellentesque.`;

const createStory = (type: string) => ({
  render: () =>
    html`<pulse-alert variant=${type}> ${alertContent} </pulse-alert>`,
});

export const Default: Story = createStory("info");
export const Success: Story = createStory("success");
export const Error: Story = createStory("error");
