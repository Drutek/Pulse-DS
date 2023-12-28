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

  @state()
  title = "";

  firstUpdated() {
    if (this.defaultSlot && this.title === "") {
      this.title = this.defaultSlot.assignedNodes()[0]?.textContent ?? "";
    }
  }

  render() {
    const classes = {
      "pulse-c-breadcrumb": true,
    };

    return html`<li class="${classMap(classes)}">
      ${this.href
        ? html`<a
            class="pulse-c-breadcrumb__link"
            href="${this.href}"
            title="${this.title}"
          >
            <slot></slot>
          </a>`
        : html`<span title="${this.title}"><slot></slot></span>`}
    </li>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-breadcrumb": PulseBreadcrumb;
  }
}
