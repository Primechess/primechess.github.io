import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseFen } from './chess';
import { FEATURED_LINES } from '../data/featuredLines';
import {
  MAX_ACTIVE_PACKS,
  parsePacksManifest,
  getRotationSlotLabel,
  filterPacks,
  countByCategory,
  formatPrice,
  isSafeExternalUrl,
  isSafeRelativePdfPath,
} from './packs';

const sampleRaw = {
  version: 1,
  updatedAt: '2026-12-19',
  storeTitle: 'Primechess Weekly 3-Pack Vault',
  defaultPriceUsd: 3,
  packs: [
    {
      id: 'oldest-pack',
      title: 'Oldest Pack Should Retire',
      subtitle: 'Should drop automatically once a 4th weekly pack arrives.',
      category: 'openings',
      priceUsd: 3,
      pages: 10,
      linesCount: 5,
      level: '600–1200 Elo',
      status: 'available',
      updatedAt: '2026-11-28',
      fen: 'r1bqkb1r/pppp1p1p/5np1/4p3/2BnP3/3P1Q2/PPP2PPP/RNB1K1NR',
      keyMove: '5... Nd4!',
      keyTakeaway: 'Retires automatically.',
      includes: ['Core line'],
      buyUrl: 'https://gumroad.com/l/primechess-old',
      pdfPath: './pdfs/old.pdf',
    },
    {
      id: 'stafford-traps',
      title: 'Stafford Gambit Kills',
      subtitle: '8-move sacrifices against unprepared e4 players.',
      category: 'traps',
      priceUsd: 3,
      pages: 14,
      linesCount: 9,
      level: '800–1600 Elo',
      status: 'available',
      updatedAt: '2026-12-19',
      fen: 'r1bqk2r/ppp2ppp/2p5/2b3B1/4n3/3P4/PPP2PPP/RN1QKB1R',
      keyMove: '6... Nxe4!!',
      keyTakeaway: 'Taking the queen allows mate on g4.',
      includes: ['Nxe4 queen sacrifice', 'Bxf2+ forcing lines'],
      buyUrl: 'https://gumroad.com/l/primechess-stafford',
      pdfPath: './pdfs/stafford-gambit.pdf',
    },
    {
      id: 'englund-traps',
      title: 'Englund Gambit Traps',
      subtitle: 'Classic queen and bishop mate traps.',
      category: 'traps',
      priceUsd: 3,
      pages: 14,
      linesCount: 8,
      level: '700–1500 Elo',
      status: 'available',
      updatedAt: '2026-12-12',
      fen: 'r1b1k1nr/pppp1ppp/2n5/4P3/1b6/2B2N2/PqP1PPPP/RN1QKB1R',
      keyMove: '6... Bb4!!',
      keyTakeaway: 'Pins c3 and threatens Qc1#.',
      includes: ['Core pin line'],
      buyUrl: '',
      pdfPath: '',
    },
    {
      id: 'tal-vs-carlsen',
      title: 'What If: Tal vs Carlsen',
      subtitle: 'Attacking intuition against endgame precision.',
      category: 'what-ifs',
      priceUsd: 3,
      pages: 18,
      linesCount: 6,
      level: 'All levels',
      status: 'available',
      updatedAt: '2026-12-05',
      fen: 'rn1q1bnr/ppp1kB1p/3p2p1/3NN3/4P3/8/PPPP1PPP/R1BbK2R',
      keyMove: '7. Nd5#',
      keyTakeaway: 'Knight harmony dominates the uncastled king.',
      includes: ['Three knight sacs', 'King-hunt patterns'],
      buyUrl: 'javascript:alert(1)',
      pdfPath: '../../etc/passwd.pdf',
    },
    {
      id: 'malformed-entry',
      title: '',
      category: 'unknown',
    },
  ],
};

test('parsePacksManifest keeps only 3 newest valid packs and strips unsafe URLs/paths', () => {
  const manifest = parsePacksManifest(sampleRaw);
  assert.equal(manifest.packs.length, MAX_ACTIVE_PACKS);
  assert.deepEqual(
    manifest.packs.map((p) => p.id),
    ['stafford-traps', 'englund-traps', 'tal-vs-carlsen']
  );
  assert.equal(
    manifest.packs[0].buyUrl,
    'https://gumroad.com/l/primechess-stafford'
  );
  assert.equal(manifest.packs[0].pdfPath, './pdfs/stafford-gambit.pdf');
  assert.equal(manifest.packs[2].buyUrl, undefined);
  assert.equal(manifest.packs[2].pdfPath, undefined);
});

test('getRotationSlotLabel labels newest, middle, and retiring slots accurately', () => {
  assert.equal(getRotationSlotLabel(0, 3), 'New this week');
  assert.equal(getRotationSlotLabel(1, 3), 'Active drop');
  assert.equal(getRotationSlotLabel(2, 3), 'Leaving next week');
});

test('filterPacks filters accurately by category and search query', () => {
  const manifest = parsePacksManifest(sampleRaw);
  assert.equal(filterPacks(manifest.packs, 'all', '').length, 3);
  assert.equal(filterPacks(manifest.packs, 'traps', '').length, 2);
  assert.equal(filterPacks(manifest.packs, 'all', 'tal').length, 1);
  assert.equal(filterPacks(manifest.packs, 'openings', '').length, 0);
  assert.equal(filterPacks(manifest.packs, 'traps', 'nxe4').length, 1);
});

test('shipped public/data/packs.json has exactly 3 active packs with legal FENs', () => {
  const raw = JSON.parse(readFileSync('public/data/packs.json', 'utf8'));
  const manifest = parsePacksManifest(raw);
  assert.equal(raw.packs.length, MAX_ACTIVE_PACKS);
  assert.equal(manifest.packs.length, MAX_ACTIVE_PACKS);
  for (const pack of manifest.packs) {
    assert.equal(parseFen(pack.fen).length, 8);
  }
});

test('all featured hero Shorts lines contain valid 8x8 FEN boards', () => {
  for (const line of FEATURED_LINES) {
    assert.ok(line.steps.length >= 3);
    for (const step of line.steps) {
      assert.equal(parseFen(step.fen).length, 8);
    }
  }
});

test('countByCategory and formatPrice return exact values', () => {
  const manifest = parsePacksManifest(sampleRaw);
  assert.deepEqual(countByCategory(manifest.packs), {
    all: 3,
    traps: 2,
    openings: 0,
    'what-ifs': 1,
    tactics: 0,
  });
  assert.equal(formatPrice(3), '$3');
  assert.equal(formatPrice(3.5), '$3.50');
  assert.equal(isSafeExternalUrl('https://buy.stripe.com/test'), true);
  assert.equal(isSafeExternalUrl('javascript:void(0)'), false);
  assert.equal(isSafeRelativePdfPath('./pdfs/pack-01.pdf'), true);
  assert.equal(isSafeRelativePdfPath('./pdfs/../secret.pdf'), false);
});
