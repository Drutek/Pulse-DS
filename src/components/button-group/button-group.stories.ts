import type { Meta, StoryObj } from "@storybook/web-components";
import "./button-group";
import "../button/button";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-button-group",
  title: "Interactive/Button Group",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-button-group variant="primary">
      <pulse-button variant="primary" text="Button 1"></pulse-button>
      <pulse-button variant="primary" text="Button 2"></pulse-button>
    </pulse-button-group>`,
};

export const linkButtons: Story = {
  render: () =>
    html`<pulse-button-group variant="primary">
      <pulse-button
        variant="primary"
        text="Get on the waitlist"
        href="#"
        size="lg"
      ></pulse-button>
      <pulse-button
        variant="secondary"
        text="Watch video"
        href="#"
        size="lg"
      ></pulse-button>
    </pulse-button-group>`,
};

export const mixedButtons: Story = {
  render: () =>
    html` <pulse-button-group slot="actions">
      <pulse-button
        variant="primary"
        size="lg"
        fullwidth
        href="#"
        text="Get on the waitlist"
      >
        >Button</pulse-button
      >
      <pulse-button variant="secondary" size="lg" fullwidth text="Watch video">
        <svg
          slot="icon"
          width="30"
          height="32"
          viewBox="0 0 30 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 9.20563C1.08363 14.4694 1.16726 19.7362 1.25088 25C6.33934 20.281 13.3319 16.8075 21 15.1855C14.0428 12.5934 7.88968 8.73127 3.18077 4"
            fill="#DB45A8"
          />
          <path
            d="M1.2702 7.36366C2.25722 14.7576 2.80267 22.2425 3.2096 29.6797L0.486647 28.5542C3.20527 25.71 6.30918 23.2425 9.64685 21.1732C15.1967 17.723 21.3915 15.3291 27.7941 14.052L27.5257 17.5022C22.9975 15.6018 18.5949 13.1645 14.6555 10.2468C10.7204 7.33769 7.1187 3.92642 4.20527 0C7.91524 3.0736 11.8417 5.81387 16.0018 8.18617C20.1144 10.5368 24.4088 12.5065 28.846 14.1342C30.4824 14.7273 30.3396 17.1602 28.6642 17.5672C26.253 18.1689 23.8763 18.8875 21.5516 19.749C18.1057 21.0131 14.7767 22.5758 11.6036 24.42C8.40875 26.2945 5.38277 28.4546 2.63384 30.9395C1.64682 31.8659 -0.0631379 31.0737 0.00179735 29.7317C0.0407585 27.8702 0.101365 26.0044 0.1663 24.1429C0.382751 18.5715 0.685782 12.9178 1.26587 7.36366H1.2702Z"
            fill="#263238"
          />
        </svg>
      </pulse-button>
    </pulse-button-group>`,
};
export const NarrowButtonGroup: Story = {
  render: () =>
    html`<pulse-button-group isNarrow>
      <pulse-button variant="primary" text="Narrow Button 1"></pulse-button>
      <pulse-button variant="secondary" text="Narrow Button 2"></pulse-button>
    </pulse-button-group>`,
};
