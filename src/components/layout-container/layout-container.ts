import { LitElement, html, unsafeCSS } from "lit";
import styles from "./layout-container.scss?inline";
import { classMap } from "lit/directives/class-map.js";
import { property } from "lit/decorators.js";

/**
 * @slot - The contents of the layout container
 */
export class PulseLayoutContainer extends LitElement {
  static get styles() {
    return unsafeCSS(styles);
  }

  @property({ type: Boolean })
  noLeftPad: boolean;

  @property({ type: Boolean })
  noRightPad: boolean;

  render() {
    const componentClassName = {
      "pulse-c-layout-container": true,
      "pulse-c-layout-container--no-left-pad": this.noLeftPad,
      "pulse-c-layout-container--no-right-pad": this.noRightPad,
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
