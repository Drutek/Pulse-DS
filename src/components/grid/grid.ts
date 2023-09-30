import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import styles from "./grid.scss?inline";

@customElement("pulse-grid")
export class PulseGrid extends LitElement {
  static get styles() {
    return unsafeCSS(styles);
  }

  @property({ type: String })
  variant: "1up" | "2up" | "3up" | "4up" = "1up";

  @property({ type: Boolean })
  compact: boolean;

  render() {
    const componentClassNames = {
      "pulse-c-grid": true,
      [`pulse-c-grid--${this.variant}`]: true,
      "pulse-c-grid--compact": this.compact,
    };
    return html`<div class="${classMap(componentClassNames)}">
      <slot></slot>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-grid": PulseGrid;
  }
}
