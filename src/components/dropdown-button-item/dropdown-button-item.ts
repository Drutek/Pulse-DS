import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./dropdown-button-item.scss?inline";

@customElement("pulse-dropdown-button-item")
export class PulseDropdownButtonItem extends LitElement {
  static styles = unsafeCSS(style);

  @property()
  href?: string | null;

  @property()
<<<<<<< HEAD
  text = "Item";

  @property()
=======
>>>>>>> f7f54b3 (Addition of Dropdown Button Component (#66))
  target: "_blank" | "_self" | "_parent" | "_top" = "_self";

  @property()
  variant: "primary" | "danger" = "primary";

  render() {
    const classes = {
      "pulse-c-dropdown-button-item": true,
      "pulse-c-dropdown-button-item--primary": this.variant === "primary",
      "pulse-c-dropdown-button-item--danger": this.variant === "danger",
    };
    return html`<li class="${classMap(classes)}">
      <slot>
        <a
          class="pulse-c-dropdown-button-item__link"
          href=${this.href}
          target=${this.target}
          >${this.text}</a
        >
      </slot>
    </li>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-dropdown-button-item": PulseDropdownButtonItem;
  }
}
