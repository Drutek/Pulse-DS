import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./accordion.scss?inline";

@customElement("pulse-accordion")
export class PulseAccordion extends LitElement {
    static styles = unsafeCSS(style);

    render() {
        const classes = {
            "pulse-c-accordion": true,
        };
        return html`<div class="${classMap(classes)}"><slot></slot></div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
    "pulse-accordion": PulseAccordion;
  }
}
