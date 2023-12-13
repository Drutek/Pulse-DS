import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { isServer } from "lit";

import style from "./dropdown-button.scss?inline";

@customElement("pulse-dropdown-button")
export class PulseDropdownButton extends LitElement {
  static styles = unsafeCSS(style);

  /**
   * Whether the dropdown is open or not
   */
  @state()
  isOpen = false;

  /**
   * The text to display on the button
   */
  @property()
  text = "Button";

  connectedCallback() {
    super.connectedCallback();
    if (!isServer) {
      document.addEventListener("click", this.closeOnOutsideClick.bind(this));
    }
    // set up an event listener on the document to close the dropdown when clicking outside
  }

  /**
   * Close the dropdown if the user clicks outside of it
   */
  private closeOnOutsideClick(e: MouseEvent) {
    if (e.target == this) {
      return;
    }

    this.isOpen = false;
  }

  /**
   * Toggle the dropdown
   */
  private toggle() {
    this.isOpen = !this.isOpen;
  }

  render() {
    const classes = {
      "pulse-c-dropdown-button": true,
      "pulse-c-dropdown-button--open": this.isOpen,
    };
    return html`<div class="${classMap(classes)}">
      <button
        aria-expanded=${this.isOpen}
        aria-haspopup="true"
        aria-controls="menu"
        aria-label=${this.text}
        class="pulse-c-dropdown-button__button"
        @click=${this.toggle}
      >
        <slot name="text">${this.text}</slot>
      </button>
      <menu class="pulse-c-dropdown-button__menu" id="menu">
        <ul class="pulse-c-dropdown-button__menu-list">
          <slot></slot>
        </ul>
      </menu>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-dropdown-button": PulseDropdownButton;
  }
}
