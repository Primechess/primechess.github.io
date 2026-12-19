import type { BoardArrow, BoardBadge } from './chess';

export const MAX_ACTIVE_PACKS = 3;

export type PackCategory = 'traps' | 'openings' | 'what-ifs' | 'tactics';

export type PackStatus = 'available' | 'coming_soon';

export interface PackItem {
  id: string;
  title: string;
  subtitle: string;
  category: PackCategory;
  priceUsd: number;
  pages: number;
  linesCount: number;
  level: string;
  status: PackStatus;
  updatedAt: string;
  fen: string;
  flipped?: boolean;
  highlightSquares?: string[];
  arrow?: BoardArrow;
  badge?: BoardBadge;
  keyMove: string;
  keyTakeaway: string;
  includes: string[];
  pdfPath?: string;
  buyUrl?: string;
  sourceShortTitle?: string;
}

export interface PacksManifest {
  version: number;
  updatedAt: string;
  storeTitle: string;
  defaultPriceUsd: number;
  packs: PackItem[];
}

const VALID_CATEGORIES = new Set<PackCategory>([
  'traps',
  'openings',
  'what-ifs',
  'tactics',
]);

const VALID_STATUSES = new Set<PackStatus>(['available', 'coming_soon']);

export const CATEGORY_LABELS: Record<PackCategory | 'all', string> = {
  all: 'All Packs',
  traps: 'Traps',
  openings: 'Openings',
  'what-ifs': 'What-Ifs',
  tactics: 'Tactics',
};

/**
 * Validates that a link uses http(s) so untrusted manifest edits cannot inject
 * javascript: or data: URIs into checkout or download buttons.
 */
export function isSafeExternalUrl(url?: string): boolean {
  if (!url || typeof url !== 'string') {
    return false;
  }
  const trimmed = url.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Validates a relative static PDF path inside the repository (e.g. "./pdfs/file.pdf").
 */
export function isSafeRelativePdfPath(pdfPath?: string): boolean {
  if (!pdfPath || typeof pdfPath !== 'string') {
    return false;
  }
  const trimmed = pdfPath.trim();
  if (!trimmed || trimmed.includes('..')) {
    return false;
  }
  return /^(?:\.\/)?pdfs\/[a-zA-Z0-9._-]+\.pdf$/.test(trimmed);
}

export function formatPrice(priceUsd: number): string {
  if (!Number.isFinite(priceUsd) || priceUsd < 0) {
    return '$3';
  }
  return Number.isInteger(priceUsd)
    ? `$${priceUsd}`
    : `$${priceUsd.toFixed(2)}`;
}

/**
 * Returns the rotation label for the weekly 3-pack storefront.
 */
export function getRotationSlotLabel(index: number, total: number): string {
  if (index === 0) {
    return 'New this week';
  }
  if (total >= MAX_ACTIVE_PACKS && index === total - 1) {
    return 'Leaving next week';
  }
  return 'Active drop';
}

function isValidPackItem(value: unknown): value is PackItem {
  if (!value || typeof value !== 'object') {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.trim().length > 0 &&
    typeof candidate.title === 'string' &&
    candidate.title.trim().length > 0 &&
    typeof candidate.subtitle === 'string' &&
    typeof candidate.category === 'string' &&
    VALID_CATEGORIES.has(candidate.category as PackCategory) &&
    typeof candidate.priceUsd === 'number' &&
    Number.isFinite(candidate.priceUsd) &&
    candidate.priceUsd >= 0 &&
    typeof candidate.pages === 'number' &&
    Number.isFinite(candidate.pages) &&
    candidate.pages > 0 &&
    typeof candidate.linesCount === 'number' &&
    Number.isFinite(candidate.linesCount) &&
    candidate.linesCount >= 0 &&
    typeof candidate.level === 'string' &&
    typeof candidate.status === 'string' &&
    VALID_STATUSES.has(candidate.status as PackStatus) &&
    typeof candidate.fen === 'string' &&
    candidate.fen.split('/').length === 8 &&
    typeof candidate.keyMove === 'string' &&
    typeof candidate.keyTakeaway === 'string' &&
    Array.isArray(candidate.includes)
  );
}

function parseDateStamp(dateStr?: string): number {
  if (!dateStr || typeof dateStr !== 'string') {
    return 0;
  }
  const ms = Date.parse(dateStr);
  return Number.isNaN(ms) ? 0 : ms;
}

/**
 * Safely parses `public/data/packs.json`, sorting newest-first and enforcing
 * the weekly 3-PDF rotation cap so at most 3 active sheets are ever shown.
 */
export function parsePacksManifest(raw: unknown): PacksManifest {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Packs manifest must be a JSON object');
  }
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.packs)) {
    throw new Error('Packs manifest must contain a "packs" array');
  }

  const validPacks = obj.packs
    .filter(isValidPackItem)
    .map((item, originalIndex) => ({
      item: {
        ...item,
        includes: item.includes.filter((line) => typeof line === 'string'),
        buyUrl: isSafeExternalUrl(item.buyUrl)
          ? item.buyUrl?.trim()
          : undefined,
        pdfPath: isSafeRelativePdfPath(item.pdfPath)
          ? item.pdfPath?.trim()
          : undefined,
      },
      originalIndex,
      timestamp: parseDateStamp(item.updatedAt),
    }))
    .sort((a, b) => {
      if (b.timestamp !== a.timestamp) {
        return b.timestamp - a.timestamp;
      }
      return a.originalIndex - b.originalIndex;
    })
    .slice(0, MAX_ACTIVE_PACKS)
    .map((entry) => entry.item);

  return {
    version: typeof obj.version === 'number' ? obj.version : 1,
    updatedAt:
      typeof obj.updatedAt === 'string'
        ? obj.updatedAt
        : new Date().toISOString().slice(0, 10),
    storeTitle:
      typeof obj.storeTitle === 'string'
        ? obj.storeTitle
        : 'Primechess Weekly 3-Pack Vault',
    defaultPriceUsd:
      typeof obj.defaultPriceUsd === 'number' && obj.defaultPriceUsd >= 0
        ? obj.defaultPriceUsd
        : 3,
    packs: validPacks,
  };
}

export function filterPacks(
  packs: PackItem[],
  category: PackCategory | 'all',
  query: string
): PackItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return packs.filter((pack) => {
    const matchesCategory = category === 'all' || pack.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      pack.title,
      pack.subtitle,
      pack.category,
      pack.keyMove,
      pack.level,
      ...pack.includes,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function countByCategory(
  packs: PackItem[]
): Record<PackCategory | 'all', number> {
  const counts: Record<PackCategory | 'all', number> = {
    all: packs.length,
    traps: 0,
    openings: 0,
    'what-ifs': 0,
    tactics: 0,
  };

  for (const pack of packs) {
    counts[pack.category] += 1;
  }

  return counts;
}
