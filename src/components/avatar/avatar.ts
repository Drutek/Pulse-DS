import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./avatar.scss?inline";

@customElement("pulse-avatar")
export class PulseAvatar extends LitElement {
  static styles = unsafeCSS(style);

  @property()
  size: "small" | "medium" | "large" = "medium";

  @property()
  src: string;

  render() {
    const classes = {
      "pulse-c-avatar": true,
    };
    return html`<div class="${classMap(classes)}"><slot></slot></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-avatar": PulseAvatar;
  }
}
