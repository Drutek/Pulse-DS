import { LitElement, html, unsafeCSS } from "lit";
import { customElement } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import style from "./footer.scss?inline";

@customElement("pulse-footer")
export class PulseFooter extends LitElement {
  static styles = unsafeCSS(style);

  render() {
    const classes = {
      "pulse-c-footer": true,
    };

    return html`<div class="${classMap(classes)}">
      <div class="left">
        <slot name="navigation"></slot>
      </div>
      <div class="right">
        <slot name="about"></slot>
      </div>
      <div class="bottom">
        <slot class="copyright" name="copyright"></slot>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-footer": PulseFooter;
  }
}
