import { LitElement, html, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import style from  './heading.scss?inline';

/**
 * An example element.
 *
 * @slot - This element has a slot
 * @csspart button - The button
 */
@customElement('pulse-heading')
export class PulseHeading extends LitElement {

    static styles = unsafeCSS(style);
  /**
   * Copy for the read the docs hint.
   */
  @property()
  variant: 'primary' | 'secondary' = 'primary';


  render() {
    return html`
      <h1>test</h1>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pulse-heading': PulseHeading
  }
}
