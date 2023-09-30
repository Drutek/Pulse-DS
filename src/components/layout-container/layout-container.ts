import { LitElement, html, unsafeCSS } from "lit";
import styles from "./layout-container.scss?inline";
import { classMap } from "lit/directives/class-map.js";

/**
 * @slot - The contents of the layout container
 */
export class PulseLayoutContainer extends LitElement {
  static get styles() {
    return unsafeCSS(styles);
  }

  render() {
    const componentClassName = {
      "pulse-c-layout-container": true,
    };

    return html`
      <div class="${classMap(componentClassName)}">
        <slot></slot>
      </div>
    `;
  }
}

if (customElements.get("ds-layout-container") === undefined) {
  customElements.define("ds-layout-container", PulseLayoutContainer);
}

declare global {
  interface HTMLElementTagNameMap {
    "ds-layout-container": PulseLayoutContainer;
  }
}
