import type { BoardArrow, BoardBadge } from '../utils/chess';

export interface LineStep {
  moveLabel: string;
  caption: string;
  fen: string;
  highlightSquares: string[];
  arrow?: BoardArrow;
  badge?: BoardBadge;
}

export interface FeaturedLine {
  id: string;
  shortTitle: string;
  categoryLabel: string;
  flipped: boolean;
  steps: LineStep[];
}

export const FEATURED_LINES: FeaturedLine[] = [
  {
    id: 'stafford',
    shortTitle: 'Stafford Gambit',
    categoryLabel: 'Opening Trap',
    flipped: true,
    steps: [
      {
        moveLabel: '6. Bg5',
        caption: 'White pins the knight and expects Black to move the queen.',
        fen: 'r1bqk2r/ppp2ppp/2p2n2/2b3B1/4P3/3P4/PPP2PPP/RN1QKB1R',
        highlightSquares: ['g5', 'd8'],
        arrow: { from: 'c1', to: 'g5', tone: 'accent' },
      },
      {
        moveLabel: '6... Nxe4!!',
        caption: 'Brilliant sacrifice — Black leaves the queen completely undefended.',
        fen: 'r1bqk2r/ppp2ppp/2p5/2b3B1/4n3/3P4/PPP2PPP/RN1QKB1R',
        highlightSquares: ['e4', 'd8'],
        arrow: { from: 'f6', to: 'e4', tone: 'brilliant' },
        badge: { square: 'e4', annotation: 'brilliant' },
      },
      {
        moveLabel: '7. Bxd8??',
        caption: 'Taking the queen is a fatal blunder. Mate in two is now forced.',
        fen: 'r1bBk2r/ppp2ppp/2p5/2b5/4n3/3P4/PPP2PPP/RN1QKB1R',
        highlightSquares: ['d8', 'f2'],
        arrow: { from: 'g5', to: 'd8', tone: 'blunder' },
        badge: { square: 'd8', annotation: 'blunder' },
      },
      {
        moveLabel: '7... Bxf2+',
        caption: 'Check on f2 forces White’s king to the only legal square, e2.',
        fen: 'r1bBk2r/ppp2ppp/2p5/8/4n3/3P4/PPP2bPP/RN1QKB1R',
        highlightSquares: ['f2', 'e1'],
        arrow: { from: 'c5', to: 'f2', tone: 'brilliant' },
        badge: { square: 'f2', annotation: 'check' },
      },
      {
        moveLabel: '8. Ke2 Bg4#',
        caption: 'Checkmate. Knight on e4 seals d2 and f2 while the bishop finishes.',
        fen: 'r2Bk2r/ppp2ppp/2p5/8/4n1b1/3P4/PPP1KbPP/RN1Q1B1R',
        highlightSquares: ['g4', 'e2'],
        arrow: { from: 'c8', to: 'g4', tone: 'brilliant' },
        badge: { square: 'g4', annotation: 'mate' },
      },
    ],
  },
  {
    id: 'englund',
    shortTitle: 'Englund Gambit',
    categoryLabel: '8-Move Mate',
    flipped: true,
    steps: [
      {
        moveLabel: '6. Bc3??',
        caption: 'White grabs at the queen and tries to trap her on b2.',
        fen: 'r1b1kbnr/pppp1ppp/2n5/4P3/8/2B2N2/PqP1PPPP/RN1QKB1R',
        highlightSquares: ['c3', 'b2'],
        arrow: { from: 'd2', to: 'c3', tone: 'blunder' },
        badge: { square: 'c3', annotation: 'blunder' },
      },
      {
        moveLabel: '6... Bb4!!',
        caption: 'Instant pin against the king. The bishop cannot move off c3.',
        fen: 'r1b1k1nr/pppp1ppp/2n5/4P3/1b6/2B2N2/PqP1PPPP/RN1QKB1R',
        highlightSquares: ['b4', 'c3'],
        arrow: { from: 'f8', to: 'b4', tone: 'brilliant' },
        badge: { square: 'b4', annotation: 'brilliant' },
      },
      {
        moveLabel: '7. Qd2 Bxc3',
        caption: 'Black trades off the pinned bishop, preparing a back-rank collapse.',
        fen: 'r1b1k1nr/pppp1ppp/2n5/4P3/8/2b2N2/PqPQPPPP/RN2KB1R',
        highlightSquares: ['c3', 'd2'],
        arrow: { from: 'b4', to: 'c3', tone: 'accent' },
      },
      {
        moveLabel: '8. Qxc3 Qc1#',
        caption: 'Queen recaptures and drops the guard on c1 — immediate checkmate.',
        fen: 'r1b1k1nr/pppp1ppp/2n5/4P3/8/2Q2N2/P1P1PPPP/RNq1KB1R',
        highlightSquares: ['c1', 'e1'],
        arrow: { from: 'b2', to: 'c1', tone: 'brilliant' },
        badge: { square: 'c1', annotation: 'mate' },
      },
    ],
  },
  {
    id: 'legals-mate',
    shortTitle: 'Legal’s Mate',
    categoryLabel: 'What-If Pattern',
    flipped: false,
    steps: [
      {
        moveLabel: '4... g6',
        caption: 'Black pins the f3 knight, overlooking the tactical shot on e5.',
        fen: 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R',
        highlightSquares: ['g4', 'd1'],
      },
      {
        moveLabel: '5. Nxe5!!',
        caption: 'Ignoring the pin, White takes e5 and offers the queen on d1.',
        fen: 'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R',
        highlightSquares: ['e5', 'f7'],
        arrow: { from: 'f3', to: 'e5', tone: 'brilliant' },
        badge: { square: 'e5', annotation: 'brilliant' },
      },
      {
        moveLabel: '5... Bxd1??',
        caption: 'Black takes the queen and walks directly into a two-move mate.',
        fen: 'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R',
        highlightSquares: ['d1'],
        arrow: { from: 'g4', to: 'd1', tone: 'blunder' },
        badge: { square: 'd1', annotation: 'blunder' },
      },
      {
        moveLabel: '6. Bxf7+ Ke7',
        caption: 'The light-squared bishop drives the king straight into the center.',
        fen: 'rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R',
        highlightSquares: ['f7', 'e7'],
        arrow: { from: 'c4', to: 'f7', tone: 'brilliant' },
        badge: { square: 'f7', annotation: 'check' },
      },
      {
        moveLabel: '7. Nd5#',
        caption: 'Two knights and one bishop deliver a spotless geometric mate.',
        fen: 'rn1q1bnr/ppp1kB1p/3p2p1/3NN3/4P3/8/PPPP1PPP/R1BbK2R',
        highlightSquares: ['d5', 'e7'],
        arrow: { from: 'c3', to: 'd5', tone: 'brilliant' },
        badge: { square: 'd5', annotation: 'mate' },
      },
    ],
  },
];
