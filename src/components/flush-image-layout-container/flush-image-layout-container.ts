import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./flush-image-layout-container.scss?inline";

@customElement("pulse-flush-image-layout-container")
export class PulseFlushImageLayoutContainer extends LitElement {
  static styles = unsafeCSS(style);

  render() {
    const classes = {
      "pulse-c-flush-image-layout-container": true,
    };

    return html`<div class="${classMap(classes)}">
      <div class="container">
        <slot name="image"></slot>
        <div class="content">
          <slot></slot>
        </div>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-flush-image-layout-container": PulseFlushImageLayoutContainer;
  }
}
