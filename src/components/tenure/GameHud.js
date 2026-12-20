import React from 'react';
import { PixelCoin, PixelQuestionBlock } from './PixelArt';

export function GameHud({
  worldLabel,
  coins,
  sfxEnabled,
  onToggleSfx,
  onHitQuestionBlock,
  statLabel = 'TENURE',
  statValue = '2026-27',
  extraStat,
}) {
  const formattedCoins = String(coins).padStart(2, '0');

  return (
    <div className="mario-hud" role="region" aria-label="Game status bar">
      <div className="mario-hud-stats">
        <div className="hud-stat">
          <span className="hud-label">{statLabel}</span>
          <span className="hud-value">{statValue}</span>
        </div>

        <div className="hud-stat">
          <span className="hud-label">COINS</span>
          <span className="hud-value hud-value--gold">
            <PixelCoin size={18} />
            <span>x{formattedCoins}</span>
          </span>
        </div>

        <div className="hud-stat">
          <span className="hud-label">WORLD</span>
          <span className="hud-value">{worldLabel}</span>
        </div>

        {extraStat && (
          <div className="hud-stat">
            <span className="hud-label">{extraStat.label}</span>
            <span className="hud-value hud-value--gold">{extraStat.value}</span>
          </div>
        )}
      </div>

      <div className="hud-actions">
        <button
          type="button"
          className="hud-qblock-btn"
          onClick={onHitQuestionBlock}
          title="Hit Question Block for a bonus coin"
          aria-label="Hit question block for a bonus coin"
        >
          <PixelQuestionBlock size={28} />
          <span>BONUS?</span>
        </button>

        <button
          type="button"
          className="hud-sfx-btn"
          aria-pressed={sfxEnabled}
          onClick={onToggleSfx}
        >
          <span>{sfxEnabled ? '♪ SFX: ON' : '♪ SFX: OFF'}</span>
        </button>
      </div>
    </div>
  );
}
