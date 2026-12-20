/**
 * Generates a crisp 16x16 pixel-art portrait SVG data URI.
 * Easily replaceable by any real photograph URL in src/data/teamData.js.
 */
export function createPixelPortrait(opts) {
  const {
    bg,
    hatColor,
    shirtColor,
    skinColor,
    hairColor,
    glasses = false,
    capInitial = '',
    hairStyle = 'short',
  } = opts;

  const hairLayer =
    hairStyle === 'long'
      ? `<rect x="4" y="4" width="8" height="7" fill="${hairColor}"/>`
      : hairStyle === 'bun'
        ? `<rect x="6" y="1" width="4" height="2" fill="${hairColor}"/><rect x="4" y="3" width="8" height="4" fill="${hairColor}"/>`
        : hairStyle === 'curly'
          ? `<rect x="3" y="3" width="10" height="4" fill="${hairColor}"/><rect x="4" y="2" width="8" height="2" fill="${hairColor}"/>`
          : `<rect x="4" y="3" width="8" height="3" fill="${hairColor}"/>`;

  const hatLayer = hatColor
    ? `
      <rect x="4" y="2" width="8" height="3" fill="${hatColor}"/>
      <rect x="3" y="4" width="11" height="1" fill="${hatColor}"/>
      <rect x="6" y="2" width="4" height="2" fill="#FFFFFF"/>
      ${
        capInitial
          ? `<text x="8" y="3.8" font-family="monospace" font-size="2.2" font-weight="bold" fill="${hatColor}" text-anchor="middle">${capInitial}</text>`
          : ''
      }
    `
    : '';

  const glassesLayer = glasses
    ? `
      <rect x="5" y="6" width="2" height="2" fill="#12121A"/>
      <rect x="9" y="6" width="2" height="2" fill="#12121A"/>
      <rect x="7" y="6" width="2" height="1" fill="#12121A"/>
      <rect x="5.3" y="6.3" width="1.4" height="1.2" fill="#BAE6FD"/>
      <rect x="9.3" y="6.3" width="1.4" height="1.2" fill="#BAE6FD"/>
    `
    : `
      <rect x="6" y="6" width="1" height="2" fill="#12121A"/>
      <rect x="9" y="6" width="1" height="2" fill="#12121A"/>
    `;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">
    <rect width="16" height="16" fill="${bg}"/>
    <rect x="1" y="1" width="1" height="1" fill="rgba(255,255,255,0.35)"/>
    <rect x="14" y="2" width="1" height="1" fill="rgba(255,255,255,0.28)"/>
    ${hairLayer}
    <!-- Neck & Shoulders -->
    <rect x="6" y="10" width="4" height="2" fill="${skinColor}"/>
    <rect x="3" y="12" width="10" height="4" fill="${shirtColor}"/>
    <rect x="5" y="12" width="6" height="4" fill="rgba(0,0,0,0.12)"/>
    <!-- Face -->
    <rect x="5" y="5" width="6" height="5" fill="${skinColor}"/>
    <rect x="4" y="6" width="1" height="3" fill="${skinColor}"/>
    <rect x="11" y="6" width="1" height="3" fill="${skinColor}"/>
    ${hatLayer}
    ${glassesLayer}
    <!-- Smile -->
    <rect x="7" y="9" width="2" height="1" fill="#9A3412"/>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
