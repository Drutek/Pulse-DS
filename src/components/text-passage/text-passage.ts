import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./text-passage.scss?inline";

@customElement("pulse-text-passage")
export class PulseTextPassage extends LitElement {
    static styles = unsafeCSS(style);

    render() {
        const classes = {
            "pulse-c-text-passage": true,
        };
        return html`<div class="${classMap(classes)}"><slot></slot></div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
    "pulse-text-passage": PulseTextPassage;
  }
}
