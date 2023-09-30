import { html } from "lit";
import "./layout-container";

export default {
  title: "Layout & Containers/Layout Container",
  component: "layout-container",
};

export const Default = () =>
  html`<pulse-layout-container>
    <f-po>Layout Container</f-po>
  </pulse-layout-container>`;

export const NoLeftPad = () =>
  html`<pulse-layout-container noLeftPad>
    <f-po>Layout Container</f-po>
  </pulse-layout-container>`;

export const NoRightPad = () =>
  html`<pulse-layout-container noRightPad>
    <f-po>Layout Container</f-po>
  </pulse-layout-container>`;
