import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./icon.scss?inline";

@customElement("pulse-icon")
export class PulseIcon extends LitElement {
  static styles = unsafeCSS(style);

  connectedCallback(): void {
    super.connectedCallback();
    this.includeIconFont();
  }

  @property({ type: String })
  icon?: string;

  @property({ type: String })
  size: "small" | "medium" | "large" = "medium";

  @state()
  hasLoaded: boolean = false;

  private includeIconFont() {
    const link = document.querySelector(
      'link[href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&display=block"]',
    );
    if (!link) {
      const link = document.createElement("link");
      link.setAttribute(
        "href",
        "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&display=block",
      );
      link.setAttribute("rel", "stylesheet");
      document.head.appendChild(link);
      this.hasLoaded = true;
      return;
    } else {
      this.hasLoaded = true;
    }
  }

  render() {
    const classes = {
      "pulse-c-icon": true,
      "material-symbols-outlined": true,
      "pulse-c-icon--small": this.size === "small",
      "pulse-c-icon--medium": this.size === "medium",
      "pulse-c-icon--large": this.size === "large",
      "pulse-c-icon--loaded": this.hasLoaded,
    };
    return html`<span aria-hidden="true" class="${classMap(classes)}"
      >${this.icon}</span
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-icon": PulseIcon;
  }
}
