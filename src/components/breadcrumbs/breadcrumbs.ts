import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./breadcrumbs.scss?inline";

@customElement("pulse-breadcrumbs")
export class PulseBreadcrumbs extends LitElement {
  static styles = unsafeCSS(style);

  render() {
    const classes = {
      "pulse-c-breadcrumbs": true,
    };
    return html`<ol class="${classMap(classes)}">
      <slot></slot>
    </ol>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-breadcrumbs": PulseBreadcrumbs;
  }
}
