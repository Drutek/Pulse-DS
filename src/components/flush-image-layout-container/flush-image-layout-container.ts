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
      <slot
        class="pulse-c-flush-image-layout-container__image"
        name="image"
      ></slot>
      <div class="grid-content">
        <slot></slot>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-flush-image-layout-container": PulseFlushImageLayoutContainer;
  }
}
