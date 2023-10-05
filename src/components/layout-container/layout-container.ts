import { LitElement, html, unsafeCSS } from "lit";
import { property } from "lit/decorators.js";
import styles from "./layout-container.scss?inline";
import { classMap } from "lit/directives/class-map.js";

/**
 * @slot - The contents of the layout container
 */
export class PulseLayoutContainer extends LitElement {
  static get styles() {
    return unsafeCSS(styles);
  }

  @property({ type: String })
  size: "sm" | "md" | "lg" = "md";

  render() {
    const componentClassName = {
      "pulse-c-layout-container": true,
      [`pulse-c-layout-container--${this.size}`]: true,
    };

    return html`
      <div class="${classMap(componentClassName)}">
        <slot></slot>
      </div>
    `;
  }
}

if (customElements.get("pulse-layout-container") === undefined) {
  customElements.define("pulse-layout-container", PulseLayoutContainer);
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-layout-container": PulseLayoutContainer;
  }
}
