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

  @property()
  alt = "Avatar";

  render() {
    const classes = {
      "pulse-c-avatar": true,
      "pulse-c-avatar--small": this.size === "small",
      "pulse-c-avatar--medium": this.size === "medium",
      "pulse-c-avatar--large": this.size === "large",
    };
    return html`<div class="${classMap(classes)}">
      <img class="pulse-c-avatar__image" src="${this.src}" alt="${this.alt}" />
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-avatar": PulseAvatar;
  }
}
