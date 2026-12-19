import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseFen,
  squareToCoords,
  getAnnotationSymbol,
  getMoveDeltaOffset,
  describePiece,
} from './chess';

test('parseFen parses Stafford Gambit mate position accurately', () => {
  const board = parseFen(
    'r2Bk2r/ppp2ppp/2p5/8/4n1b1/3P4/PPP1KbPP/RN1Q1B1R'
  );
  assert.equal(board.length, 8);
  assert.equal(board[0][0], 'r'); // a8
  assert.equal(board[0][3], 'B'); // d8
  assert.equal(board[0][4], 'k'); // e8
  assert.equal(board[4][4], 'n'); // e4
  assert.equal(board[4][6], 'b'); // g4
  assert.equal(board[6][4], 'K'); // e2
  assert.equal(board[6][5], 'b'); // f2
  assert.equal(board[7][0], 'R'); // a1
});

test('parseFen throws on invalid rank count or width', () => {
  assert.throws(() => parseFen('8/8/8'), /expected 8 ranks/);
  assert.throws(
    () => parseFen('8/8/8/8/8/8/8/4P2'),
    /expected 8 squares/
  );
  assert.throws(
    () => parseFen('8/8/8/8/8/8/8/7X'),
    /Invalid FEN character/
  );
});

test('squareToCoords handles white and flipped black perspectives', () => {
  assert.deepEqual(squareToCoords('a8', false), { col: 0, row: 0 });
  assert.deepEqual(squareToCoords('h1', false), { col: 7, row: 7 });
  assert.deepEqual(squareToCoords('e4', false), { col: 4, row: 4 });
  assert.deepEqual(squareToCoords('a8', true), { col: 7, row: 7 });
  assert.deepEqual(squareToCoords('h1', true), { col: 0, row: 0 });
  assert.throws(() => squareToCoords('z9'), /Invalid algebraic square/);
});

test('getAnnotationSymbol, getMoveDeltaOffset, and describePiece return expected values', () => {
  assert.equal(getAnnotationSymbol('brilliant'), '!!');
  assert.equal(getAnnotationSymbol('blunder'), '??');
  assert.equal(getAnnotationSymbol('mate'), '#');
  assert.deepEqual(getMoveDeltaOffset('f6', 'e4', false), { dx: 100, dy: -200 });
  assert.deepEqual(getMoveDeltaOffset('f6', 'e4', true), { dx: -100, dy: 200 });
  assert.equal(describePiece('N'), 'White Knight');
  assert.equal(describePiece('q'), 'Black Queen');
});
