export type PieceCode =
  | 'K'
  | 'Q'
  | 'R'
  | 'B'
  | 'N'
  | 'P'
  | 'k'
  | 'q'
  | 'r'
  | 'b'
  | 'n'
  | 'p';

export type BoardMatrix = (PieceCode | null)[][];

export type MoveAnnotation = 'brilliant' | 'blunder' | 'mate' | 'check' | 'best';

export interface BoardArrow {
  from: string;
  to: string;
  tone: 'brilliant' | 'blunder' | 'accent';
}

export interface BoardBadge {
  square: string;
  annotation: MoveAnnotation;
}

const VALID_PIECES = new Set<string>([
  'K',
  'Q',
  'R',
  'B',
  'N',
  'P',
  'k',
  'q',
  'r',
  'b',
  'n',
  'p',
]);

/**
 * Parses the piece-placement field of a standard FEN string into an 8x8 matrix
 * ordered from rank 8 (row 0) down to rank 1 (row 7), file a (col 0) to h (col 7).
 */
export function parseFen(fen: string): BoardMatrix {
  const boardPart = fen.trim().split(/\s+/)[0] ?? '';
  const ranks = boardPart.split('/');

  if (ranks.length !== 8) {
    throw new Error(`Invalid FEN: expected 8 ranks, received ${ranks.length}`);
  }

  return ranks.map((rankStr, rankIndex) => {
    const row: (PieceCode | null)[] = [];

    for (const ch of rankStr) {
      if (ch >= '1' && ch <= '8') {
        const emptyCount = Number(ch);
        for (let i = 0; i < emptyCount; i += 1) {
          row.push(null);
        }
      } else if (VALID_PIECES.has(ch)) {
        row.push(ch as PieceCode);
      } else {
        throw new Error(`Invalid FEN character "${ch}" on rank ${8 - rankIndex}`);
      }
    }

    if (row.length !== 8) {
      throw new Error(
        `Invalid FEN rank ${8 - rankIndex}: expected 8 squares, received ${row.length}`
      );
    }

    return row;
  });
}

/**
 * Converts algebraic square notation (e.g. "e4") to 0-indexed grid coordinates.
 * When `flipped` is true, Black's perspective is returned (rank 1 at top, file h at left).
 */
export function squareToCoords(
  square: string,
  flipped = false
): { col: number; row: number } {
  const normalized = square.trim().toLowerCase();
  if (!/^[a-h][1-8]$/.test(normalized)) {
    throw new Error(`Invalid algebraic square: "${square}"`);
  }

  const fileIndex = normalized.charCodeAt(0) - 'a'.charCodeAt(0); // 0..7 (a..h)
  const rankNumber = Number(normalized[1]); // 1..8

  if (flipped) {
    return { col: 7 - fileIndex, row: rankNumber - 1 };
  }

  return { col: fileIndex, row: 8 - rankNumber };
}

/**
 * Returns the visual glyph label for a chess move evaluation marker.
 */
export function getAnnotationSymbol(annotation: MoveAnnotation): string {
  switch (annotation) {
    case 'brilliant':
      return '!!';
    case 'blunder':
      return '??';
    case 'mate':
      return '#';
    case 'check':
      return '+';
    case 'best':
      return '!';
  }
}

/**
 * Computes the SVG viewBox delta (dx, dy) from `from` to `to` square so a
 * piece rendered at its destination can smoothly glide from its origin square.
 */
export function getMoveDeltaOffset(
  from: string,
  to: string,
  flipped = false,
  cellSize = 100
): { dx: number; dy: number } {
  const start = squareToCoords(from, flipped);
  const end = squareToCoords(to, flipped);
  return {
    dx: (start.col - end.col) * cellSize,
    dy: (start.row - end.row) * cellSize,
  };
}

/**
 * Returns accessible description for a chess piece symbol.
 */
export function describePiece(piece: PieceCode): string {
  const color = piece === piece.toUpperCase() ? 'White' : 'Black';
  const kindMap: Record<string, string> = {
    k: 'King',
    q: 'Queen',
    r: 'Rook',
    b: 'Bishop',
    n: 'Knight',
    p: 'Pawn',
  };
  return `${color} ${kindMap[piece.toLowerCase()]}`;
}
