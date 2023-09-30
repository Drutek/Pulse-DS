import { html } from "lit";
import "./layout-container";

export default {
  title: "Molecules/Layout & Containers/Layout Container",
  component: "layout-container",
};

export const Default = () =>
  html`<pulse-layout-container>
    <f-po>Layout Container</f-po>
  </pulse-layout-container>`;
