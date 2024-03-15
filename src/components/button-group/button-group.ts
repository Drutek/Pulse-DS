import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./button-group.scss?inline";

@customElement("pulse-button-group")
export class PulseButtonGroup extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: Boolean })
  isNarrow: boolean = false;

  render() {
    const classes = {
      "pulse-c-button-group": true,
      "pulse-c-button-group--narrow": this.isNarrow,
    };
    return html`<div class="${classMap(classes)}"><slot></slot></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-button-group": PulseButtonGroup;
  }
}
