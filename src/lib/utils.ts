import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function colorScore(value: number): string {
  const v = Math.max(1, Math.min(100, Math.round(value)));
  // Hue logic: lock to red below 60, then ramp 0° -> 120° from 60..100
  const hue = v < 60 ? 0 : 120 * ((v - 60) / 40); // 60->0°, 100->120°
  return hslToHex(hue, 100, 50);
}

function hslToHex(h: number, s: number, l: number): string {
  const _h = ((h % 360) + 360) % 360;
  const _s = s / 100;
  const _l = l / 100;

  const c = (1 - Math.abs(2 * _l - 1)) * _s;
  const x = c * (1 - Math.abs(((_h / 60) % 2) - 1));
  const m = _l - c / 2;

  let r1 = 0,
    g1 = 0,
    b1 = 0;
  if (_h < 60) [r1, g1, b1] = [c, x, 0];
  else if (_h < 120) [r1, g1, b1] = [x, c, 0];
  else if (_h < 180) [r1, g1, b1] = [0, c, x];
  else if (_h < 240) [r1, g1, b1] = [0, x, c];
  else if (_h < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  const to255 = (n: number) => Math.round((n + m) * 255);
  const toHex = (n: number) => n.toString(16).padStart(2, "0").toUpperCase();

  const r = to255(r1),
    g = to255(g1),
    b = to255(b1);
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function colorValue(value: number): string {
  const hue = (value / 20) * 120; // 0→0°, 10→60°, 20→120°
  return hslToHex(hue, 100, 50);
}

export function escapeRegExp(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function fuzzyMatch(pattern: string, str: string): boolean {
  pattern =
    ".*" +
    pattern
      .toLowerCase()
      .split("")
      .map((l) => `${escapeRegExp(l)}.*`)
      .join("");
  const re = new RegExp(pattern);
  return re.test(str.toLowerCase());
}

export function getRandomNumber(min: number, max: number): number {
  min = Math.ceil(min); // Ensure minimum is an integer
  max = Math.floor(max); // Ensure maximum is an integer
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function invert01(
  x: number,
  opts: { clamp?: boolean; decimals?: number } = {}
): number {
  const { clamp = false, decimals = 10 } = opts;

  if (!Number.isFinite(x)) throw new TypeError("x must be a finite number");

  let v = x;
  if (clamp) {
    v = Math.max(0, Math.min(1, v));
  } else if (v < 0 || v > 1) {
    throw new RangeError("x must be in [0, 1]. Use { clamp: true } to clamp.");
  }

  const y = 1 - v;

  // Round to tame floating-point noise (e.g., 0.30000000000000004)
  const p = 10 ** decimals;
  return Math.round(y * p) / p;
}

export function splitIntoFive(
  x: number,
  opts: { clamp?: boolean; decimals?: number } = {}
): number[] {
  const { clamp = false, decimals = 10 } = opts;

  if (!Number.isFinite(x)) throw new TypeError("x must be a finite number");
  let v = x;

  if (clamp) {
    v = Math.max(0, Math.min(5, v));
  } else if (v < 0 || v > 5) {
    throw new RangeError("x must be in [0, 5]. Use { clamp: true } to clamp.");
  }

  let ones = Math.floor(v);
  const p = 10 ** decimals;
  let remainder = Math.round((v - ones) * p) / p;

  // Handle rounding edge case like remainder -> 1.0000000000
  if (remainder >= 1) {
    ones += 1;
    remainder = 0;
  }
  if (ones > 5) {
    ones = 5;
    remainder = 0;
  }

  const out: number[] = [];
  for (let i = 0; i < Math.min(ones, 5); i++) out.push(1);
  if (out.length < 5 && remainder > 0) out.push(remainder);
  while (out.length < 5) out.push(0);
  return out;
}
