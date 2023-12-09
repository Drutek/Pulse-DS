import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./badge.scss?inline";

@customElement("pulse-badge")
export class PulseBadge extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  variant?: "success" | "danger" | "warning" | "info" = "info";

  render() {
    const classes = {
      "pulse-c-badge": true,
      "pulse-c-badge--success": this.variant === "success",
      "pulse-c-badge--danger": this.variant === "danger",
      "pulse-c-badge--warning": this.variant === "warning",
      "pulse-c-badge--info": this.variant === "info",
    };
    return html`<div class="${classMap(classes)}"><slot></slot></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-badge": PulseBadge;
  }
}
