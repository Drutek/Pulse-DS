import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import { infoSvg } from "./assets/info-svg";
import { errorSvg } from "./assets/error-svg";
import { successSvg } from "./assets/success-svg";

import style from "./alert.scss?inline";

const getSvgIcon = (variant: "info" | "success" | "error") => {
  switch (variant) {
    case "success":
      return successSvg();
    case "error":
      return errorSvg();
    default:
      return infoSvg();
  }
};

@customElement("pulse-alert")
export class PulseAlert extends LitElement {
  static styles = unsafeCSS(style);

  @property()
  variant: "info" | "success" | "error" = "info";

  render() {
    const classes = {
      "pulse-c-alert": true,
      [`pulse-c-alert--${this.variant}`]: true,
    };

    const svgIcon = html`${getSvgIcon(this.variant)}`;

    return html`<div class="${classMap(classes)}">
      <div class="icon">${svgIcon}</div>
      <div class="content">
        <slot></slot>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-alert": PulseAlert;
  }
}
