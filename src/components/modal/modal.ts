import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./modal.scss?inline";

@customElement("pulse-modal")
export class PulseModal extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: Boolean })
  isOpen: boolean = false;

  render() {
    const classes = {
      "pulse-c-modal": true,
      "pulse-c-modal--open": this.isOpen,
    };
    return html` <div class="${classMap(classes)}">
      <div class="pulse-c-modal__content">
        <slot></slot>
        <div class="pulse-c-modal__footer">
          <slot name="footer"></slot>
        </div>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-modal": PulseModal;
  }
}
