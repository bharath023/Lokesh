// Official India Post / IIT Hyderabad / NRSC-ISRO DIGIPIN4 (4x4 Recursive Grid) Offline Codec
// Bounding Box (EPSG:4326): Lat 2.5°N to 38.5°N, Lon 63.5°E to 99.5°E

export const DIGIPIN4_GRID: readonly string[][] = [
  ['F', 'C', '9', '8'],
  ['J', '3', '2', '7'],
  ['K', '4', '5', '6'],
  ['L', 'M', 'P', 'T'],
];

const MIN_LAT = 2.5;
const MAX_LAT = 38.5;
const MIN_LON = 63.5;
const MAX_LON = 99.5;

export interface DigipinLevelStep {
  level: number;
  symbol: string;
  row: number;
  col: number;
  cellApproxSize: string;
}

const LEVEL_SIZES = [
  '~1,000 km',
  '~250 km',
  '~62.5 km',
  '~15.6 km (DIGIPIN4)',
  '~3.9 km',
  '~975 m',
  '~244 m',
  '~61 m',
  '~15.2 m',
  '~3.8 m × 3.8 m',
];

export function encodeDigipin4(lat: number, lon: number): {
  code: string;
  compact: string;
  steps: DigipinLevelStep[];
  inBounds: boolean;
} {
  if (lat < MIN_LAT || lat > MAX_LAT || lon < MIN_LON || lon > MAX_LON) {
    return { code: 'OUT-OF-BNDS', compact: '', steps: [], inBounds: false };
  }

  let minLat = MIN_LAT;
  let maxLat = MAX_LAT;
  let minLon = MIN_LON;
  let maxLon = MAX_LON;

  const steps: DigipinLevelStep[] = [];
  let compact = '';

  for (let level = 1; level <= 10; level++) {
    const latDiv = (maxLat - minLat) / 4;
    const lonDiv = (maxLon - minLon) / 4;

    // Row 0 is North (maxLat descending); Col 0 is West (minLon ascending)
    let row = Math.floor((maxLat - lat) / latDiv);
    let col = Math.floor((lon - minLon) / lonDiv);

    row = Math.max(0, Math.min(3, row));
    col = Math.max(0, Math.min(3, col));

    const symbol = DIGIPIN4_GRID[row][col];
    compact += symbol;
    steps.push({
      level,
      symbol,
      row,
      col,
      cellApproxSize: LEVEL_SIZES[level - 1],
    });

    // Narrow bounding box for next 4x4 subdivision
    const nextMaxLat = maxLat - row * latDiv;
    const nextMinLat = nextMaxLat - latDiv;
    const nextMinLon = minLon + col * lonDiv;
    const nextMaxLon = nextMinLon + lonDiv;

    minLat = nextMinLat;
    maxLat = nextMaxLat;
    minLon = nextMinLon;
    maxLon = nextMaxLon;
  }

  const code = `${compact.slice(0, 3)}-${compact.slice(3, 6)}-${compact.slice(6, 10)}`;
  return { code, compact, steps, inBounds: true };
}

export function decodeDigipin4(rawCode: string): {
  valid: boolean;
  lat: number;
  lon: number;
  formatted: string;
} {
  const clean = rawCode.toUpperCase().replace(/[^2-9CFJKLMPT]/g, '');
  if (clean.length < 4 || clean.length > 10) {
    return { valid: false, lat: 0, lon: 0, formatted: '' };
  }

  let minLat = MIN_LAT;
  let maxLat = MAX_LAT;
  let minLon = MIN_LON;
  let maxLon = MAX_LON;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    let foundRow = -1;
    let foundCol = -1;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (DIGIPIN4_GRID[r][c] === ch) {
          foundRow = r;
          foundCol = c;
          break;
        }
      }
      if (foundRow !== -1) break;
    }
    if (foundRow === -1) return { valid: false, lat: 0, lon: 0, formatted: '' };

    const latDiv = (maxLat - minLat) / 4;
    const lonDiv = (maxLon - minLon) / 4;

    const nextMaxLat = maxLat - foundRow * latDiv;
    const nextMinLat = nextMaxLat - latDiv;
    const nextMinLon = minLon + foundCol * lonDiv;
    const nextMaxLon = nextMinLon + lonDiv;

    minLat = nextMinLat;
    maxLat = nextMaxLat;
    minLon = nextMinLon;
    maxLon = nextMaxLon;
  }

  const formatted =
    clean.length === 10
      ? `${clean.slice(0, 3)}-${clean.slice(3, 6)}-${clean.slice(6, 10)}`
      : clean;

  return {
    valid: true,
    lat: Number(((minLat + maxLat) / 2).toFixed(6)),
    lon: Number(((minLon + maxLon) / 2).toFixed(6)),
    formatted,
  };
}
