import { useEffect, useId, useState } from 'react';
import {
  describePiece,
  getAnnotationSymbol,
  getMoveDeltaOffset,
  parseFen,
  squareToCoords,
  type BoardArrow,
  type BoardBadge,
  type PieceCode,
} from '../utils/chess';

interface ChessBoardProps {
  fen: string;
  flipped?: boolean;
  highlightSquares?: string[];
  arrow?: BoardArrow;
  badge?: BoardBadge;
  showCoordinates?: boolean;
  animateKey?: string;
  movedPiece?: { from: string; to: string };
  label?: string;
  className?: string;
}

const LIGHT_SQUARE = '#ECEFF4';
const DARK_SQUARE = '#5E7790';
const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

/**
 * Clean Staunton-inspired geometric vector pieces styled to match the crisp
 * contrast of @Prim.echess Shorts diagrams at any resolution.
 */
function PieceGlyph({ piece }: { piece: PieceCode }) {
  const isWhite = piece === piece.toUpperCase();
  const fill = isWhite ? '#FFFFFF' : '#141A24';
  const stroke = isWhite ? '#1B2432' : '#08090B';
  const detail = isWhite ? '#1B2432' : '#94A3B8';
  const kind = piece.toLowerCase();

  return (
    <g transform="translate(50 52) scale(0.8)">
      <ellipse cx="0" cy="30" rx="22" ry="4.5" fill="#08090B" fillOpacity="0.18" />
      {kind === 'p' && (
        <>
          <circle cx="0" cy="-16" r="10.5" fill={fill} stroke={stroke} strokeWidth="3.2" />
          <path
            d="M -11 -4 C -10 -7, 10 -7, 11 -4 L 9 6 C 14 10, 17 18, 19 26 L -19 26 C -17 18, -14 10, -9 6 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <rect x="-22" y="25" width="44" height="7" rx="3.5" fill={fill} stroke={stroke} strokeWidth="3.2" />
        </>
      )}
      {kind === 'r' && (
        <>
          <path
            d="M -20 -26 L -11 -26 L -11 -18 L -4 -18 L -4 -26 L 4 -26 L 4 -18 L 11 -18 L 11 -26 L 20 -26 L 20 -11 L 13 -6 L 14 18 L 21 24 L -21 24 L -14 18 L -13 -6 L -20 -11 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <rect x="-23" y="24" width="46" height="8" rx="3" fill={fill} stroke={stroke} strokeWidth="3.2" />
          <line x1="-13" y1="-6" x2="13" y2="-6" stroke={detail} strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {kind === 'n' && (
        <>
          <path
            d="M -19 24 C -18 12, -11 4, -5 -3 C -11 -1, -18 1, -22 -4 C -24 -7, -21 -12, -16 -16 C -11 -20, -6 -25, 0 -27 L 4 -30 L 8 -23 C 17 -19, 23 -9, 22 6 C 21 15, 19 20, 19 24 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <circle cx="-6" cy="-16" r="2.2" fill={detail} />
          <path d="M 3 -22 C 12 -16, 17 -6, 16 14" fill="none" stroke={detail} strokeWidth="2.3" strokeLinecap="round" />
          <rect x="-23" y="24" width="46" height="8" rx="3" fill={fill} stroke={stroke} strokeWidth="3.2" />
        </>
      )}
      {kind === 'b' && (
        <>
          <circle cx="0" cy="-28" r="4.8" fill={fill} stroke={stroke} strokeWidth="3" />
          <path
            d="M 0 -22 C 12 -14, 15 -2, 10 10 L 14 21 L -14 21 L -10 10 C -15 -2, -12 -14, 0 -22 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <line x1="-2" y1="-10" x2="7" y2="-1" stroke={detail} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="-10" y1="10" x2="10" y2="10" stroke={detail} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M -22 25 C -12 20, 12 20, 22 25 L 22 31 L -22 31 Z" fill={fill} stroke={stroke} strokeWidth="3.2" strokeLinejoin="round" />
        </>
      )}
      {kind === 'q' && (
        <>
          <circle cx="-24" cy="-20" r="4.2" fill={fill} stroke={stroke} strokeWidth="2.8" />
          <circle cx="-11" cy="-27" r="4.2" fill={fill} stroke={stroke} strokeWidth="2.8" />
          <circle cx="0" cy="-30" r="4.2" fill={fill} stroke={stroke} strokeWidth="2.8" />
          <circle cx="11" cy="-27" r="4.2" fill={fill} stroke={stroke} strokeWidth="2.8" />
          <circle cx="24" cy="-20" r="4.2" fill={fill} stroke={stroke} strokeWidth="2.8" />
          <path
            d="M -22 -16 L -14 14 L 14 14 L 22 -16 L 11 -2 L 8 -22 L 0 -5 L -8 -22 L -11 -2 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M -16 14 L 16 14 L 19 23 L -19 23 Z" fill={fill} stroke={stroke} strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="-23" y="23" width="46" height="8" rx="3" fill={fill} stroke={stroke} strokeWidth="3.2" />
        </>
      )}
      {kind === 'k' && (
        <>
          <path d="M 0 -32 L 0 -17 M -6.5 -25 L 6.5 -25" stroke={isWhite ? '#F8FAFC' : '#CBD5E1'} strokeWidth="6" strokeLinecap="round" />
          <path d="M 0 -32 L 0 -17 M -6.5 -25 L 6.5 -25" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M -22 -3 C -26 -14, -12 -20, -4 -10 L 0 -15 L 4 -10 C 12 -20, 26 -14, 22 -3 C 19 5, 16 10, 15 16 L -15 16 C -16 10, -19 5, -22 -3 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M -15 16 L 15 16 L 19 23 L -19 23 Z" fill={fill} stroke={stroke} strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="-23" y="23" width="46" height="8" rx="3" fill={fill} stroke={stroke} strokeWidth="3.2" />
        </>
      )}
    </g>
  );
}

export function ChessBoard({
  fen,
  flipped = false,
  highlightSquares = [],
  arrow,
  badge,
  showCoordinates = false,
  animateKey,
  movedPiece,
  label = 'Chess position diagram',
  className = '',
}: ChessBoardProps) {
  const instanceId = useId();
  const markerId = `arrow-${instanceId.replace(/:/g, '')}`;
  const matrix = parseFen(fen);
  const cellSize = 100;
  const boardSize = cellSize * 8;
  const highlightSet = new Set(highlightSquares.map((s) => s.toLowerCase()));

  const [settledKey, setSettledKey] = useState<string | undefined>(animateKey);

  useEffect(() => {
    if (!animateKey || !movedPiece) {
      setSettledKey(animateKey);
      return;
    }
    setSettledKey(undefined);
    let innerFrame = 0;
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => {
        setSettledKey(animateKey);
      });
    });
    return () => {
      cancelAnimationFrame(outerFrame);
      if (innerFrame) {
        cancelAnimationFrame(innerFrame);
      }
    };
  }, [animateKey, movedPiece]);

  const displayFiles = flipped ? [...FILES].reverse() : FILES;
  const displayRanks = flipped ? [...RANKS].reverse() : RANKS;

  const arrowToneColor =
    arrow?.tone === 'blunder'
      ? '#E05252'
      : arrow?.tone === 'accent'
        ? '#F59E0B'
        : '#26C2A3';

  const badgeColors: Record<BoardBadge['annotation'], { bg: string; text: string }> = {
    brilliant: { bg: '#26C2A3', text: '#061311' },
    blunder: { bg: '#E05252', text: '#FFFFFF' },
    mate: { bg: '#08090B', text: '#26C2A3' },
    check: { bg: '#F59E0B', text: '#111827' },
    best: { bg: '#22C55E', text: '#052E16' },
  };

  let arrowCoords: { x1: number; y1: number; x2: number; y2: number; endX: number; endY: number } | null = null;
  if (arrow) {
    const start = squareToCoords(arrow.from, flipped);
    const end = squareToCoords(arrow.to, flipped);
    const x1 = start.col * cellSize + cellSize / 2;
    const y1 = start.row * cellSize + cellSize / 2;
    const x2 = end.col * cellSize + cellSize / 2;
    const y2 = end.row * cellSize + cellSize / 2;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const trim = 32;
    arrowCoords = {
      x1,
      y1,
      x2,
      y2,
      endX: x2 - Math.cos(angle) * trim,
      endY: y2 - Math.sin(angle) * trim,
    };
  }

  let badgePos: { x: number; y: number; symbol: string; colors: { bg: string; text: string } } | null = null;
  if (badge) {
    const pos = squareToCoords(badge.square, flipped);
    badgePos = {
      x: pos.col * cellSize + 82,
      y: pos.row * cellSize + 18,
      symbol: getAnnotationSymbol(badge.annotation),
      colors: badgeColors[badge.annotation],
    };
  }

  const moveTarget = movedPiece?.to.toLowerCase();
  const moveOffset = movedPiece
    ? getMoveDeltaOffset(movedPiece.from, movedPiece.to, flipped, cellSize)
    : null;

  let ripplePos: { cx: number; cy: number } | null = null;
  if (animateKey && movedPiece) {
    const target = squareToCoords(movedPiece.to, flipped);
    ripplePos = {
      cx: target.col * cellSize + cellSize / 2,
      cy: target.row * cellSize + cellSize / 2,
    };
  }

  return (
    <div className={`relative select-none overflow-hidden ${className}`}>
      <svg
        viewBox={`0 0 ${boardSize} ${boardSize}`}
        className="block w-full h-full"
        role="img"
        aria-label={label}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="4.2"
            markerHeight="4.2"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill={arrowToneColor} />
          </marker>
        </defs>

        {/* Squares */}
        {Array.from({ length: 8 }).map((_, displayRow) =>
          Array.from({ length: 8 }).map((__, displayCol) => {
            const rankIdx = flipped ? 7 - displayRow : displayRow;
            const fileIdx = flipped ? 7 - displayCol : displayCol;
            const squareName = `${FILES[fileIdx]}${8 - rankIdx}`;
            const isLight = (displayRow + displayCol) % 2 === 0;
            const isHighlighted = highlightSet.has(squareName);

            return (
              <g key={squareName}>
                <rect
                  x={displayCol * cellSize}
                  y={displayRow * cellSize}
                  width={cellSize}
                  height={cellSize}
                  fill={isLight ? LIGHT_SQUARE : DARK_SQUARE}
                />
                {isHighlighted && (
                  <rect
                    key={`hl-${squareName}-${animateKey ?? 'static'}`}
                    x={displayCol * cellSize}
                    y={displayRow * cellSize}
                    width={cellSize}
                    height={cellSize}
                    fill={arrow?.tone === 'blunder' ? '#E05252' : '#26C2A3'}
                    fillOpacity="0.34"
                    className={animateKey ? 'animate-pc-highlight' : undefined}
                  />
                )}
              </g>
            );
          })
        )}

        {/* Coordinates */}
        {showCoordinates &&
          displayRanks.map((rank, i) => (
            <text
              key={`r-${rank}`}
              aria-hidden="true"
              x="7"
              y={i * cellSize + 20}
              fontSize="16"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
              fill={i % 2 === 0 ? DARK_SQUARE : LIGHT_SQUARE}
            >
              {rank}
            </text>
          ))}
        {showCoordinates &&
          displayFiles.map((file, i) => (
            <text
              key={`f-${file}`}
              aria-hidden="true"
              x={i * cellSize + 84}
              y={boardSize - 7}
              fontSize="16"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
              fill={i % 2 === 0 ? LIGHT_SQUARE : DARK_SQUARE}
            >
              {file}
            </text>
          ))}

        {/* Concentric landing impact ripple on target square */}
        {ripplePos && (
          <circle
            key={`rip-${animateKey}`}
            aria-hidden="true"
            cx={ripplePos.cx}
            cy={ripplePos.cy}
            r="44"
            fill="none"
            stroke={arrowToneColor}
            strokeWidth="6"
            className="animate-pc-ripple"
          />
        )}

        {/* Tactical arrow */}
        {arrowCoords && (
          <line
            key={`arr-${animateKey ?? 'static'}`}
            aria-hidden="true"
            pathLength={1}
            x1={arrowCoords.x1}
            y1={arrowCoords.y1}
            x2={arrowCoords.endX}
            y2={arrowCoords.endY}
            stroke={arrowToneColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeOpacity="0.8"
            markerEnd={`url(#${markerId})`}
            className={animateKey ? 'animate-pc-arrow' : undefined}
          />
        )}

        {/* Pieces */}
        {Array.from({ length: 8 }).map((_, displayRow) =>
          Array.from({ length: 8 }).map((__, displayCol) => {
            const rankIdx = flipped ? 7 - displayRow : displayRow;
            const fileIdx = flipped ? 7 - displayCol : displayCol;
            const piece = matrix[rankIdx][fileIdx];
            if (!piece) {
              return null;
            }

            const squareName = `${FILES[fileIdx]}${8 - rankIdx}`;
            const isMovingPiece =
              Boolean(animateKey) &&
              Boolean(moveOffset) &&
              squareName === moveTarget;
            const tx =
              displayCol * cellSize +
              (isMovingPiece && settledKey !== animateKey ? moveOffset!.dx : 0);
            const ty =
              displayRow * cellSize +
              (isMovingPiece && settledKey !== animateKey ? moveOffset!.dy : 0);

            return (
              <g
                key={
                  isMovingPiece
                    ? `mv-${animateKey}-${piece}`
                    : `p-${displayRow}-${displayCol}`
                }
                aria-hidden="true"
                data-piece={describePiece(piece)}
                style={{
                  transform: `translate(${tx}px, ${ty}px)`,
                  transition:
                    isMovingPiece && settledKey === animateKey
                      ? 'transform 430ms cubic-bezier(0.22, 1, 0.36, 1)'
                      : undefined,
                }}
              >
                <PieceGlyph piece={piece} />
              </g>
            );
          })
        )}

        {/* Evaluation badge (!!, ??, #, +, !) */}
        {badgePos && (
          <g
            key={`bdg-${animateKey ?? 'static'}`}
            aria-hidden="true"
            transform={`translate(${badgePos.x}, ${badgePos.y})`}
          >
            <g className={animateKey ? 'animate-pc-badge' : undefined}>
              <circle
                cx="0"
                cy="0"
                r="20"
                fill={badgePos.colors.bg}
                stroke="#08090B"
                strokeWidth="4"
              />
              <text
                x="0"
                y="6.5"
                textAnchor="middle"
                fontSize="19"
                fontWeight="700"
                fontFamily="Bricolage Grotesque, sans-serif"
                fill={badgePos.colors.text}
              >
                {badgePos.symbol}
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
