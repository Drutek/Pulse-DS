import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import style from "./heading.scss?inline";

/**
 * An example element.
 *
 * @slot - This element has a slot
 * @csspart button - The button
 */
@customElement("pulse-heading")
export class PulseHeading extends LitElement {
  static styles = unsafeCSS(style);
  /**
   * Copy for the read the docs hint.
   */
  @property()
  tagName: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" = "h1";

  @property()
  variant?:
    | "headline-lg"
    | "headline"
    | "headline-sm"
    | "title-lg"
    | "title"
    | "title-sm" = "headline";

  render() {
    const classes = {
      "pulse-c-heading": true,
      [`pulse-c-heading--tag-${this.tagName}`]: true,
      [`pulse-c-heading--${this.variant}`]: true,
    };
    switch (this.tagName) {
      case "h1":
        return html`<h1 class=${classMap(classes)}>
          <slot></slot><slot name="two"></slot>
        </h1>`;
      case "h2":
        return html`<h2 class=${classMap(classes)}><slot></slot></h2>`;
      case "h3":
        return html`<h3 class=${classMap(classes)}><slot></slot></h3>`;
      case "h4":
        return html`<h4 class=${classMap(classes)}><slot></slot></h4>`;
      case "h5":
        return html`<h5 class=${classMap(classes)}><slot></slot></h5>`;
      case "h6":
        return html`<h6 class=${classMap(classes)}><slot></slot></h6>`;
      default:
        return html`<h1 class=${classMap(classes)}><slot></slot></h1>`;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-heading": PulseHeading;
  }
}
