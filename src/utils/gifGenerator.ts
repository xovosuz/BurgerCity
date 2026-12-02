import type { GifOption } from '../types/restaurant';

// Palette: 16 colors (4-bit color table, indices 0..15)
const PALETTE: Array<[number, number, number]> = [
  [254, 249, 235], // 0: warm cream bg
  [28, 25, 23],    // 1: espresso ink
  [245, 183, 0],   // 2: golden mustard
  [253, 224, 71],  // 3: bright yellow
  [180, 83, 9],    // 4: toasted brioche / tandir crust
  [120, 53, 15],   // 5: grilled patty brown
  [220, 38, 38],   // 6: tomato / berry red
  [22, 163, 74],   // 7: crisp lettuce green
  [255, 255, 255], // 8: crisp white
  [251, 146, 60],  // 9: warm orange glow
  [234, 88, 12],   // 10: fire amber
  [56, 189, 248],  // 11: ice / sparkle blue
  [244, 63, 94],   // 12: heart rose
  [217, 119, 6],   // 13: melted cheddar
  [214, 211, 209], // 14: soft warm gray
  [168, 85, 247],  // 15: celebration accent
];

function encodeLzw(indices: Uint8Array, minCodeSize: number): number[] {
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;

  let codeSize = minCodeSize + 1;
  let nextCode = eoiCode + 1;
  let dict = new Map<string, number>();

  const resetDict = () => {
    dict = new Map<string, number>();
    for (let i = 0; i < clearCode; i++) {
      dict.set(String(i), i);
    }
    codeSize = minCodeSize + 1;
    nextCode = eoiCode + 1;
  };

  resetDict();

  const outputBytes: number[] = [];
  let bitBuffer = 0;
  let bitCount = 0;

  const writeCode = (code: number, size: number) => {
    bitBuffer |= code << bitCount;
    bitCount += size;
    while (bitCount >= 8) {
      outputBytes.push(bitBuffer & 0xff);
      bitBuffer >>= 8;
      bitCount -= 8;
    }
  };

  writeCode(clearCode, codeSize);

  let prefix = String(indices[0] ?? 0);
  for (let i = 1; i < indices.length; i++) {
    const k = String(indices[i]);
    const combined = `${prefix},${k}`;
    if (dict.has(combined)) {
      prefix = combined;
    } else {
      writeCode(dict.get(prefix)!, codeSize);
      if (nextCode < 4096) {
        dict.set(combined, nextCode++);
        if (nextCode > 1 << codeSize && codeSize < 12) {
          codeSize++;
        }
      } else {
        writeCode(clearCode, codeSize);
        resetDict();
      }
      prefix = k;
    }
  }

  writeCode(dict.get(prefix)!, codeSize);
  writeCode(eoiCode, codeSize);

  if (bitCount > 0) {
    outputBytes.push(bitBuffer & 0xff);
  }

  return outputBytes;
}

function uint8ToBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes).toString('base64');
  }
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function encodeAnimatedGif(
  width: number,
  height: number,
  frames: Uint8Array[],
  delayCs: number = 18
): string {
  const bytes: number[] = [];
  const pushStr = (s: string) => {
    for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
  };
  const pushWord = (n: number) => {
    bytes.push(n & 0xff, (n >> 8) & 0xff);
  };

  // Header
  pushStr('GIF89a');
  // Logical Screen Descriptor
  pushWord(width);
  pushWord(height);
  bytes.push(0xf3); // Global color table flag (1), color res (7), sort (0), size of GCT = 2^(3+1) = 16
  bytes.push(0); // bg color index
  bytes.push(0); // pixel aspect ratio

  // Global Color Table (16 * 3 bytes)
  for (const [r, g, b] of PALETTE) {
    bytes.push(r, g, b);
  }

  // Netscape 2.0 looping application extension
  bytes.push(0x21, 0xff, 0x0b);
  pushStr('NETSCAPE2.0');
  bytes.push(0x03, 0x01, 0x00, 0x00, 0x00);

  const minCodeSize = 4;

  for (const frame of frames) {
    // Graphic Control Extension
    bytes.push(0x21, 0xf9, 0x04, 0x04);
    pushWord(delayCs);
    bytes.push(0x00, 0x00);

    // Image Descriptor
    bytes.push(0x2c);
    pushWord(0);
    pushWord(0);
    pushWord(width);
    pushWord(height);
    bytes.push(0x00); // No local color table

    // LZW Image Data
    bytes.push(minCodeSize);
    const lzwBytes = encodeLzw(frame, minCodeSize);
    for (let i = 0; i < lzwBytes.length; i += 255) {
      const chunk = lzwBytes.slice(i, i + 255);
      bytes.push(chunk.length);
      for (const b of chunk) bytes.push(b);
    }
    bytes.push(0x00); // Block Terminator
  }

  // Trailer
  bytes.push(0x3b);

  return `data:image/gif;base64,${uint8ToBase64(new Uint8Array(bytes))}`;
}

function createCanvas(w: number, h: number, bg = 0): Uint8Array {
  const arr = new Uint8Array(w * h);
  arr.fill(bg);
  return arr;
}

function fillRect(
  buf: Uint8Array,
  w: number,
  h: number,
  x: number,
  y: number,
  rw: number,
  rh: number,
  color: number
) {
  for (let py = Math.max(0, Math.floor(y)); py < Math.min(h, Math.ceil(y + rh)); py++) {
    for (let px = Math.max(0, Math.floor(x)); px < Math.min(w, Math.ceil(x + rw)); px++) {
      buf[py * w + px] = color;
    }
  }
}

function fillCircle(
  buf: Uint8Array,
  w: number,
  h: number,
  cx: number,
  cy: number,
  r: number,
  color: number
) {
  const r2 = r * r;
  for (let py = Math.max(0, Math.floor(cy - r)); py <= Math.min(h - 1, Math.ceil(cy + r)); py++) {
    for (let px = Math.max(0, Math.floor(cx - r)); px <= Math.min(w - 1, Math.ceil(cx + r)); px++) {
      if ((px - cx) * (px - cx) + (py - cy) * (py - cy) <= r2) {
        buf[py * w + px] = color;
      }
    }
  }
}

function drawStar(
  buf: Uint8Array,
  w: number,
  h: number,
  cx: number,
  cy: number,
  outerR: number,
  color: number
) {
  const innerR = outerR * 0.45;
  for (let py = Math.max(0, Math.floor(cy - outerR)); py <= Math.min(h - 1, Math.ceil(cy + outerR)); py++) {
    for (let px = Math.max(0, Math.floor(cx - outerR)); px <= Math.min(w - 1, Math.ceil(cx + outerR)); px++) {
      const dx = px - cx;
      const dy = py - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > outerR) continue;
      const angle = Math.atan2(dy, dx) + Math.PI / 2;
      const sector = ((angle % ((2 * Math.PI) / 5)) + (2 * Math.PI) / 5) % ((2 * Math.PI) / 5);
      const halfSector = Math.PI / 5;
      const t = Math.abs(sector - halfSector) / halfSector;
      const maxR = innerR + (outerR - innerR) * t;
      if (dist <= maxR) {
        buf[py * w + px] = color;
      }
    }
  }
}

function drawHeart(buf: Uint8Array, w: number, h: number, cx: number, cy: number, scale: number, color: number) {
  for (let py = 0; py < h; py++) {
    for (let px = 0; px < w; px++) {
      const nx = (px - cx) / scale;
      const ny = -(py - cy) / scale;
      const eq = Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * Math.pow(ny, 3);
      if (eq <= 0) {
        buf[py * w + px] = color;
      }
    }
  }
}

function buildSizzlingBurgerGif(): string {
  const w = 64;
  const h = 48;
  const frames: Uint8Array[] = [];
  for (let f = 0; f < 4; f++) {
    const buf = createCanvas(w, h, 0);
    const bounce = f % 2 === 0 ? 0 : -2;
    // Steam wisps
    const steamShift = f * 2;
    fillCircle(buf, w, h, 24, 9 - (steamShift % 5), 2, 14);
    fillCircle(buf, w, h, 38, 10 - ((steamShift + 2) % 5), 2, 14);
    // Top bun
    fillCircle(buf, w, h, 32, 22 + bounce, 14, 4);
    fillRect(buf, w, h, 16, 22 + bounce, 32, 14, 0);
    fillRect(buf, w, h, 18, 18 + bounce, 28, 5, 4);
    // Sesame seeds
    fillRect(buf, w, h, 25, 13 + bounce, 2, 1, 8);
    fillRect(buf, w, h, 34, 12 + bounce, 2, 1, 8);
    fillRect(buf, w, h, 39, 15 + bounce, 2, 1, 8);
    // Lettuce
    fillRect(buf, w, h, 17, 23 + bounce, 30, 3, 7);
    // Melted cheddar
    fillRect(buf, w, h, 18, 26 + bounce, 28, 3, 2);
    fillRect(buf, w, h, 24, 29 + bounce, 4, 2, 2);
    fillRect(buf, w, h, 36, 29 + bounce, 4, 2, 2);
    // Grilled patty
    fillRect(buf, w, h, 18, 29 + bounce, 28, 5, 5);
    // Bottom bun
    fillRect(buf, w, h, 19, 34 + bounce, 26, 5, 4);
    // Sparkle
    if (f % 2 === 0) {
      drawStar(buf, w, h, 53, 14, 4, 2);
    } else {
      drawStar(buf, w, h, 11, 16, 4, 9);
    }
    frames.push(buf);
  }
  return encodeAnimatedGif(w, h, frames, 20);
}

function buildFiveStarsGif(): string {
  const w = 64;
  const h = 48;
  const frames: Uint8Array[] = [];
  for (let f = 0; f < 5; f++) {
    const buf = createCanvas(w, h, 1);
    for (let s = 0; s < 5; s++) {
      const cx = 10 + s * 11;
      const cy = s === f ? 21 : 25;
      const color = s <= f ? 3 : 2;
      drawStar(buf, w, h, cx, cy, s === f ? 6 : 5, color);
    }
    frames.push(buf);
  }
  return encodeAnimatedGif(w, h, frames, 18);
}

function buildHotLavashGif(): string {
  const w = 64;
  const h = 48;
  const frames: Uint8Array[] = [];
  for (let f = 0; f < 4; f++) {
    const buf = createCanvas(w, h, 0);
    // Plate
    fillRect(buf, w, h, 10, 36, 44, 4, 14);
    // Grilled Lavash body
    const shift = f % 2 === 0 ? 0 : -1;
    fillRect(buf, w, h, 14, 22 + shift, 36, 13, 4);
    fillRect(buf, w, h, 16, 23 + shift, 32, 11, 13);
    // Grill marks
    fillRect(buf, w, h, 20, 22 + shift, 2, 13, 5);
    fillRect(buf, w, h, 30, 22 + shift, 2, 13, 5);
    fillRect(buf, w, h, 40, 22 + shift, 2, 13, 5);
    // Fresh greens + tomato peeking out
    fillCircle(buf, w, h, 14, 28 + shift, 4, 7);
    fillCircle(buf, w, h, 13, 27 + shift, 2, 6);
    // Rising heat waves
    fillCircle(buf, w, h, 25, 14 - f, 2, 9);
    fillCircle(buf, w, h, 38, 12 - ((f + 1) % 4), 2, 10);
    frames.push(buf);
  }
  return encodeAnimatedGif(w, h, frames, 20);
}

function buildLoveHeartGif(): string {
  const w = 64;
  const h = 48;
  const frames: Uint8Array[] = [];
  const scales = [9, 11, 12, 10];
  for (let f = 0; f < 4; f++) {
    const buf = createCanvas(w, h, 0);
    drawHeart(buf, w, h, 32, 25, scales[f], f % 2 === 0 ? 6 : 12);
    if (f >= 1) drawStar(buf, w, h, 12, 12, 4, 2);
    if (f >= 2) drawStar(buf, w, h, 52, 14, 4, 9);
    frames.push(buf);
  }
  return encodeAnimatedGif(w, h, frames, 18);
}

function buildColdDrinkGif(): string {
  const w = 64;
  const h = 48;
  const frames: Uint8Array[] = [];
  for (let f = 0; f < 4; f++) {
    const buf = createCanvas(w, h, 0);
    // Straw
    fillRect(buf, w, h, 36, 6, 3, 18, 6);
    // Glass
    fillRect(buf, w, h, 22, 16, 20, 24, 11);
    fillRect(buf, w, h, 24, 20, 16, 18, 5);
    // Ice cubes
    fillRect(buf, w, h, 26, 21 + (f % 2), 5, 5, 8);
    fillRect(buf, w, h, 33, 23 - (f % 2), 5, 5, 8);
    // Fizz bubbles
    fillCircle(buf, w, h, 28, 13 - f, 1.5, 11);
    fillCircle(buf, w, h, 34, 11 - ((f + 2) % 4), 1.5, 2);
    frames.push(buf);
  }
  return encodeAnimatedGif(w, h, frames, 20);
}

function buildChefFireGif(): string {
  const w = 64;
  const h = 48;
  const frames: Uint8Array[] = [];
  for (let f = 0; f < 4; f++) {
    const buf = createCanvas(w, h, 1);
    const flicker = f % 2 === 0 ? 0 : 2;
    fillCircle(buf, w, h, 32, 30, 11, 6);
    fillCircle(buf, w, h, 32 - flicker, 25, 9, 10);
    fillCircle(buf, w, h, 32 + flicker, 21, 6, 9);
    fillCircle(buf, w, h, 32, 29, 5, 3);
    drawStar(buf, w, h, 13, 15 + flicker, 4, 3);
    drawStar(buf, w, h, 51, 17 - flicker, 4, 2);
    frames.push(buf);
  }
  return encodeAnimatedGif(w, h, frames, 16);
}

let cachedPresets: GifOption[] | null = null;

export function getPresetGifs(): GifOption[] {
  if (cachedPresets) return cachedPresets;
  cachedPresets = [
    {
      id: 'sizzling-burger',
      label: {
        uz: 'Mazali Burger',
        ru: 'Сочный Бургер',
        en: 'Sizzling Burger',
        hi: 'स्वादिष्ट बर्गर',
        ph: 'Masarap na Burger',
      },
      dataUrl: buildSizzlingBurgerGif(),
    },
    {
      id: 'five-stars',
      label: {
        uz: '5 Yulduz',
        ru: '5 Звёзд',
        en: '5 Stars',
        hi: '5 स्टार',
        ph: '5 Bituin',
      },
      dataUrl: buildFiveStarsGif(),
    },
    {
      id: 'hot-lavash',
      label: {
        uz: 'Issiq Lavash',
        ru: 'Горячий Лаваш',
        en: 'Hot Lavash',
        hi: 'गरम लवाश',
        ph: 'Mainit na Lavash',
      },
      dataUrl: buildHotLavashGif(),
    },
    {
      id: 'chef-fire',
      label: {
        uz: 'Olovli Taom',
        ru: 'Огонь!',
        en: 'Pure Fire',
        hi: 'कमाल का स्वाद',
        ph: 'Sobrang Sarap',
      },
      dataUrl: buildChefFireGif(),
    },
    {
      id: 'love-heart',
      label: {
        uz: 'Sevimli Joy',
        ru: 'Любимое Место',
        en: 'Loved It',
        hi: 'दिल जीत लिया',
        ph: 'Paborito Ko',
      },
      dataUrl: buildLoveHeartGif(),
    },
    {
      id: 'cold-drink',
      label: {
        uz: 'Muzdek Ichimlik',
        ru: 'Освежает',
        en: 'Cheers!',
        hi: 'चिल ड्रिंक्स',
        ph: 'Malamig na Inumin',
      },
      dataUrl: buildColdDrinkGif(),
    },
  ];
  return cachedPresets;
}

export function isValidGifSource(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/gif;base64,')) return true;
  if (/^https?:\/\/.+\.(gif|webp|png|jpg)(\?.*)?$/i.test(trimmed)) return true;
  return false;
}
