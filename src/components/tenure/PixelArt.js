import React from 'react';

/** Pixel Coin Sprite */
export function PixelCoin({ size = 24, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="5" y="1" width="6" height="14" fill="#12121A" />
      <rect x="4" y="2" width="8" height="12" fill="#12121A" />
      <rect x="3" y="4" width="10" height="8" fill="#12121A" />
      <rect x="5" y="2" width="6" height="12" fill="#FBD000" />
      <rect x="4" y="4" width="8" height="8" fill="#FBD000" />
      <rect x="5" y="2" width="2" height="10" fill="#FFF394" />
      <rect x="7" y="4" width="2" height="8" fill="#C99400" />
      <rect x="9" y="4" width="1" height="8" fill="#FFF394" />
    </svg>
  );
}

/** Pixel Super Star Sprite */
export function PixelStar({ size = 26, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <path
        d="M7 1H9V4H11V5H15V7H13V9H12V11H13V14H10V13H8V12H6V13H3V14H4V11H3V9H1V7H1V5H5V4H7V1Z"
        fill="#12121A"
      />
      <rect x="7" y="2" width="2" height="10" fill="#FBD000" />
      <rect x="5" y="5" width="6" height="6" fill="#FBD000" />
      <rect x="2" y="6" width="12" height="2" fill="#FBD000" />
      <rect x="4" y="8" width="8" height="3" fill="#FBD000" />
      <rect x="4" y="11" width="2" height="2" fill="#FBD000" />
      <rect x="10" y="11" width="2" height="2" fill="#FBD000" />
      <rect x="6" y="6" width="1" height="3" fill="#12121A" />
      <rect x="9" y="6" width="1" height="3" fill="#12121A" />
    </svg>
  );
}

/** Pixel Super Mushroom Sprite */
export function PixelMushroom({ size = 24, className, green = false }) {
  const capColor = green ? '#43B047' : '#E52521';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="5" y="1" width="6" height="1" fill="#12121A" />
      <rect x="3" y="2" width="10" height="1" fill="#12121A" />
      <rect x="2" y="3" width="12" height="6" fill="#12121A" />
      <rect x="4" y="9" width="8" height="6" fill="#12121A" />
      <rect x="5" y="2" width="6" height="6" fill={capColor} />
      <rect x="3" y="4" width="10" height="4" fill={capColor} />
      {/* White spots */}
      <rect x="4" y="4" width="2" height="2" fill="#FFFFFF" />
      <rect x="7" y="2" width="2" height="2" fill="#FFFFFF" />
      <rect x="10" y="4" width="2" height="2" fill="#FFFFFF" />
      {/* Stem */}
      <rect x="5" y="9" width="6" height="5" fill="#FFF8E7" />
      <rect x="6" y="10" width="1" height="2" fill="#12121A" />
      <rect x="9" y="10" width="1" height="2" fill="#12121A" />
    </svg>
  );
}

/** Pixel Fire Flower Sprite */
export function PixelFireFlower({ size = 24, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="4" y="1" width="8" height="7" fill="#12121A" />
      <rect x="3" y="2" width="10" height="5" fill="#12121A" />
      <rect x="4" y="2" width="8" height="5" fill="#E52521" />
      <rect x="5" y="3" width="6" height="3" fill="#FBD000" />
      <rect x="6" y="4" width="4" height="1" fill="#FFFFFF" />
      <rect x="7" y="8" width="2" height="7" fill="#43B047" />
      <rect x="4" y="10" width="3" height="2" fill="#43B047" />
      <rect x="9" y="10" width="3" height="2" fill="#43B047" />
    </svg>
  );
}

/** Pixel Question Block Sprite */
export function PixelQuestionBlock({ size = 28, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="0" y="0" width="16" height="16" fill="#12121A" />
      <rect x="1" y="1" width="14" height="14" fill="#FBD000" />
      <rect x="2" y="2" width="1" height="1" fill="#7C2D06" />
      <rect x="13" y="2" width="1" height="1" fill="#7C2D06" />
      <rect x="2" y="13" width="1" height="1" fill="#7C2D06" />
      <rect x="13" y="13" width="1" height="1" fill="#7C2D06" />
      {/* Question mark */}
      <rect x="5" y="4" width="6" height="2" fill="#7C2D06" />
      <rect x="9" y="6" width="2" height="2" fill="#7C2D06" />
      <rect x="7" y="8" width="2" height="2" fill="#7C2D06" />
      <rect x="7" y="11" width="2" height="2" fill="#7C2D06" />
    </svg>
  );
}

/** Pixel Warp Pipe Sprite */
export function PixelWarpPipe({ size = 26, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="1" y="1" width="14" height="5" fill="#12121A" />
      <rect x="2" y="2" width="12" height="3" fill="#43B047" />
      <rect x="4" y="2" width="2" height="3" fill="#9AE68B" />
      <rect x="3" y="6" width="10" height="9" fill="#12121A" />
      <rect x="4" y="6" width="8" height="9" fill="#43B047" />
      <rect x="5" y="6" width="2" height="9" fill="#9AE68B" />
      <rect x="10" y="6" width="2" height="9" fill="#257A29" />
    </svg>
  );
}

/** Pixel Cloud Sprite */
export function PixelCloud({ width = 110, className }) {
  return (
    <svg
      width={width}
      height={Math.round(width * 0.52)}
      viewBox="0 0 32 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="10" y="2" width="10" height="2" fill="#FFFFFF" />
      <rect x="7" y="4" width="16" height="3" fill="#FFFFFF" />
      <rect x="3" y="7" width="25" height="5" fill="#FFFFFF" />
      <rect x="5" y="12" width="21" height="2" fill="#DCEBFF" />
    </svg>
  );
}

/** Pixel Flagpole Sprite */
export function PixelFlag({ size = 26, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="3" y="1" width="2" height="2" fill="#FBD000" />
      <rect x="3" y="3" width="2" height="12" fill="#CBD5E1" />
      <rect x="5" y="3" width="8" height="5" fill="#43B047" />
      <rect x="7" y="4" width="4" height="3" fill="#FFFFFF" />
      <rect x="1" y="14" width="6" height="2" fill="#C84C0C" />
    </svg>
  );
}

/** Pixel Lock Sprite */
export function PixelLock({ size = 24, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="5" y="2" width="6" height="2" fill="#12121A" />
      <rect x="4" y="3" width="2" height="4" fill="#12121A" />
      <rect x="10" y="3" width="2" height="4" fill="#12121A" />
      <rect x="5" y="3" width="6" height="1" fill="#CBD5E1" />
      <rect x="5" y="4" width="1" height="3" fill="#CBD5E1" />
      <rect x="10" y="4" width="1" height="3" fill="#94A3B8" />
      <rect x="2" y="7" width="12" height="8" fill="#12121A" />
      <rect x="3" y="8" width="10" height="6" fill="#FBD000" />
      <rect x="3" y="8" width="2" height="6" fill="#FFF394" />
      <rect x="11" y="8" width="2" height="6" fill="#C99400" />
      <rect x="7" y="10" width="2" height="2" fill="#12121A" />
      <rect x="7" y="12" width="2" height="1" fill="#7C2D06" />
    </svg>
  );
}

/** Pixel Trophy Sprite */
export function PixelTrophy({ size = 24, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="3" y="2" width="10" height="2" fill="#12121A" />
      <rect x="1" y="3" width="3" height="4" fill="#12121A" />
      <rect x="12" y="3" width="3" height="4" fill="#12121A" />
      <rect x="2" y="4" width="1" height="2" fill="#FBD000" />
      <rect x="13" y="4" width="1" height="2" fill="#C99400" />
      <rect x="4" y="3" width="8" height="6" fill="#12121A" />
      <rect x="5" y="3" width="6" height="5" fill="#FBD000" />
      <rect x="5" y="3" width="2" height="4" fill="#FFF394" />
      <rect x="6" y="8" width="4" height="3" fill="#12121A" />
      <rect x="7" y="8" width="2" height="3" fill="#C99400" />
      <rect x="4" y="11" width="8" height="3" fill="#12121A" />
      <rect x="5" y="12" width="6" height="1" fill="#FBD000" />
    </svg>
  );
}

/** Pixel Camera Sprite */
export function PixelCamera({ size = 24, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="5" y="2" width="6" height="2" fill="#12121A" />
      <rect x="6" y="3" width="4" height="1" fill="#94A3B8" />
      <rect x="1" y="4" width="14" height="10" fill="#12121A" />
      <rect x="2" y="5" width="12" height="8" fill="#475569" />
      <rect x="2" y="5" width="12" height="2" fill="#64748B" />
      <rect x="11" y="6" width="2" height="1" fill="#FBD000" />
      <rect x="5" y="6" width="6" height="6" fill="#12121A" />
      <rect x="6" y="7" width="4" height="4" fill="#049CD8" />
      <rect x="6" y="7" width="2" height="2" fill="#BAE6FD" />
    </svg>
  );
}

/** Pixel Scroll Sprite */
export function PixelScroll({ size = 24, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="3" y="1" width="10" height="14" fill="#12121A" />
      <rect x="4" y="2" width="8" height="12" fill="#FFF8E7" />
      <rect x="2" y="2" width="12" height="2" fill="#C84C0C" />
      <rect x="2" y="12" width="12" height="2" fill="#C84C0C" />
      <rect x="5" y="5" width="6" height="1" fill="#7C2D06" />
      <rect x="5" y="7" width="6" height="1" fill="#7C2D06" />
      <rect x="5" y="9" width="4" height="1" fill="#7C2D06" />
    </svg>
  );
}

/** Renders the matching Mario power-up icon for a domain */
export function PowerUpIcon({ type, size = 22 }) {
  switch (type) {
    case 'fire-flower':
      return <PixelFireFlower size={size} />;
    case 'star':
      return <PixelStar size={size} />;
    case 'one-up':
      return <PixelMushroom size={size} green />;
    case 'coin':
      return <PixelCoin size={size} />;
    case 'crown':
      return <PixelFlag size={size} />;
    case 'feather':
      return <PixelQuestionBlock size={size} />;
    case 'mushroom':
    default:
      return <PixelMushroom size={size} />;
  }
}
