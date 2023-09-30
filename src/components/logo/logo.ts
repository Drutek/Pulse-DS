import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";

import { classMap } from "lit/directives/class-map.js";
import { Logo } from "./defaultLogo.ts";
import { newLogo } from "./newLogo.ts";

import style from "./logo.scss?inline";

@customElement("pulse-logo")
export class PulseLogo extends LitElement {
  static styles = unsafeCSS(style);

  @property()
  size: "lg" | "md" | "sm" = "md";

  @property()
  version: "default" | "new" = "default";

  render() {
    const classes = {
      "pulse-c-logo": true,
      [`pulse-c-logo--${this.size}`]: true,
    };
    return html`<div class="${classMap(classes)}">
      <slot>
        ${this.version == "new" ? unsafeHTML(newLogo) : unsafeHTML(Logo)}
      </slot>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-logo": PulseLogo;
  }
}
