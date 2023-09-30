import type { Meta, StoryObj } from "@storybook/web-components";
import "./footer";
import "../footer-navigation/footer-navigation";
import "../footer-navigation-item/footer-navigation-item";
import "../logo/logo";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-footer",
  title: "Global/Footer",
};

export default meta;

type Story = StoryObj;

const footerMarkup = (cols = "two") => html`
  <pulse-footer>
    <pulse-footer-navigation cols=${cols} slot="navigation">
      <pulse-footer-navigation-item
        text="Home"
        link="#home"
      ></pulse-footer-navigation-item>
      <pulse-footer-navigation-item
        text="About"
        link="#about"
      ></pulse-footer-navigation-item>
      <pulse-footer-navigation-item
        text="Services"
        link="#services"
      ></pulse-footer-navigation-item>
      <pulse-footer-navigation-item
        text="Products"
        link="#products"
      ></pulse-footer-navigation-item>
      <pulse-footer-navigation-item
        text="Blog"
        link="#blog"
      ></pulse-footer-navigation-item>
      <pulse-footer-navigation-item
        text="Contact"
        link="#contact"
      ></pulse-footer-navigation-item>
      <pulse-footer-navigation-item
        text="FAQ"
        link="#faq"
      ></pulse-footer-navigation-item>
      <pulse-footer-navigation-item
        text="Terms"
        link="#terms"
      ></pulse-footer-navigation-item>
    </pulse-footer-navigation>

    <div slot="about">
      <pulse-logo version="new"></pulse-logo>
      <div>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean congue
        nunc vitae finibus posuere. Aenean feugiat iaculis enim eget mattis.
      </div>
      <pulse-contact-card
        name="Charlotte T."
        phone="+1 (555) 5555"
        email="number22@example.com"
      ></pulse-contact-card>
    </div>

    <p slot="copyright">Copyright © https://pulseapp.ai</p>
  </pulse-footer>
`;

export const Default: Story = {
  render: () =>
    html`<div
      class="temporary-container-before-band"
      style="max-width: 1400px; margin:auto;"
    >
      ${footerMarkup()}
    </div>`,
};

export const ThreeColumn: Story = {
  render: () =>
    html`<div
      class="temporary-container-before-band"
      style="max-width: 1400px; margin:auto;"
    >
      ${footerMarkup("three")}
    </div>`,
};
