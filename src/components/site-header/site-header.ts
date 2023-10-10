import { LitElement, html, unsafeCSS } from "lit";
import { customElement, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import "../layout-container/layout-container";
import style from "./site-header.scss?inline";

@customElement("pulse-site-header")
export class PulseSiteHeader extends LitElement {
  static styles = unsafeCSS(style);

  @state()
  open = false;

  private toggle() {
    this.open = !this.open;
  }
  render() {
    const classes = {
      "pulse-c-site-header": true,
      "pulse-c-site-header--open": this.open,
    };
    return html`<header class="${classMap(classes)}">
      <pulse-layout-container>
        <div class="pulse-c-site-header__wrapper">
          <div class="pulse-c-site-header__upper-header">
            <a href="/" aria-label="Home"><slot name="logo"></slot></a>
            <button
              aria-label="Site Navigation"
              aria-expanded="${this.open}"
              aria-controls="site-navigation"
              @click="${this.toggle}"
              class="pulse-c-site-header__hamburger-trigger"
            >
              <svg
                width="22"
                height="15"
                viewBox="0 0 22 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="22" height="2" rx="1" fill="#263238" />
                <rect y="6.33691" width="22" height="2" rx="1" fill="#263238" />
                <rect y="12.6736" width="22" height="2" rx="1" fill="#263238" />
              </svg>
            </button>
          </div>
          <div class="pulse-c-site-header__lower-header" id="site-navigation">
            <div class="pulse-c-site-header__navigation">
              <slot name="navigation"></slot>
            </div>
            <slot name="utility-navigation"></slot>
          </div>
        </div>
      </pulse-layout-container>
    </header>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-site-header": PulseSiteHeader;
  }
}
