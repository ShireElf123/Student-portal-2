import React from "react";
import { HOME_ART } from "../../data/toddler/toddlerArt";

/** Lightweight CSS/SVG scenery for the Home meadow. Pointer-events none. */
export function MeadowLife() {
  return (
    <div className="wonder-meadow-life" aria-hidden>
      <span className="wonder-meadow-bloom wonder-meadow-bloom-a" />
      <span className="wonder-meadow-bloom wonder-meadow-bloom-b" />
      <span className="wonder-meadow-bloom wonder-meadow-bloom-c" />
      <img
        src={HOME_ART.butterfly}
        alt=""
        width={48}
        height={48}
        decoding="async"
        className="wonder-meadow-butterfly"
      />
      <svg className="wonder-meadow-spark" viewBox="0 0 24 24" width="18" height="18">
        <path d="M12 2l1.4 7.2L20 12l-6.6 2.8L12 22l-1.4-7.2L4 12l6.6-2.8Z" fill="#fde68a" opacity="0.85" />
      </svg>
    </div>
  );
}
