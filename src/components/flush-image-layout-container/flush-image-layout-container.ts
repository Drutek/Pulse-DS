import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./flush-image-layout-container.scss?inline";

@customElement("pulse-flush-image-layout-container")
export class PulseFlushImageLayoutContainer extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  align: "left" | "right" = "left";

  @property({ type: String })
  gap?: "none";

  render() {
    const classes = {
      "pulse-c-flush-image-layout-container": true,
      "pulse-c-flush-image-layout-container--align-left": this.align === "left",
      "pulse-c-flush-image-layout-container--align-right":
        this.align === "right",
      "pulse-c-flush-image-layout-container--gap-none": this.gap === "none",
    };

    return html`<div class="${classMap(classes)}">
      <div class="pulse-c-flush-image-layout-container__image">
        <slot name="image"></slot>
      </div>
      <div class="pulse-c-flush-image-layout-container__content">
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
