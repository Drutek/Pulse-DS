import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./breadcrumb.scss?inline";

@customElement("pulse-breadcrumb")
export class PulseBreadcrumb extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  href?: string = "";

  @query("slot")
  defaultSlot!: HTMLSlotElement;

  get title() {
    return this.defaultSlot?.assignedNodes()[0]?.textContent ?? "";
  }

  render() {
    const classes = {
      "pulse-c-breadcrumb": true,
    };

    return html`<li class="${classMap(classes)}">
      ${this.href
        ? html`<a class="pulse-c-breadcrumb__link" href="${this.href}">
            <slot>${this.title}</slot>
          </a>`
        : html`<span><slot>${this.title}</slot></span>`}
    </li>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-breadcrumb": PulseBreadcrumb;
  }
}
