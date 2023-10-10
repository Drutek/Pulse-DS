import { html } from "lit-html";

export const errorSvg = () =>
  html`<svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 28 28"
    title="Error Icon"
  >
    <g>
      <g>
        <g>
          <path d="M12,5.2L20.6,21H3.3L12,5.2 M12,1L0,23h24L12,1L12,1z" />
        </g>
      </g>
      <g>
        <rect x="11" y="10" width="2" height="6" />
      </g>
      <g>
        <rect x="11" y="17" width="2" height="2" />
      </g>
    </g>
  </svg> `;
