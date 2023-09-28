// Button.stories.ts

import type { Meta, StoryObj } from "@storybook/web-components";
import "./heading";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-heading",
  title: "Components/Heading",
};
export default meta;

type Story = StoryObj;

export const HeadlineLG: Story = {
  render: () =>
    html`<pulse-heading variant="headline-lg"
      >Stay on top of things<template slot="two">test</template></pulse-heading
    >`,
};

export const Headline: Story = {
  render: () =>
    html`<pulse-heading tagName="h2" variant="headline"
      >Heading</pulse-heading
    >`,
};

export const HeadlineSM: Story = {
  render: () =>
    html`<pulse-heading tagName="h3" variant="headline-sm"
      >Heading</pulse-heading
    >`,
};

export const TitleLG: Story = {
  render: () =>
    html`<pulse-heading tagName="h4" variant="title-lg"
      >Heading</pulse-heading
    >`,
};

export const Title: Story = {
  render: () =>
    html`<pulse-heading tagName="h5" variant="title">Heading</pulse-heading>`,
};

export const TitleSM: Story = {
  render: () =>
    html`<pulse-heading tagName="h6" variant="title-sm"
      >Heading</pulse-heading
    >`,
};
