import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./text-area.scss?inline";
import { PulseFormElement } from "../PulseFormElement";

@customElement("pulse-text-area")
export class PulseTextArea extends PulseFormElement {
  static styles = unsafeCSS(style);
  readonly type = "textarea";

  @query("textarea")
  field!: HTMLTextAreaElement;

  render() {
    const classes = {
      "pulse-c-text-area": true,
    };
    return html`<textarea class="${classMap(classes)}"><slot></slot></textarea>
      ${this.errors.length > 0 ? this.renderErrors() : null}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-text-area": PulseTextArea;
  }
}
