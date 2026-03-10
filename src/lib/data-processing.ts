import type { ReadonlySignal, Signal } from "@preact/signals-react";

import type { IUser } from "@/signals/users";
import type { JSX } from "react";
import { format } from "d3-format";

/* ------------ JSON-like type utilities ------------ */

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonObject | JsonArray;
export interface JsonObject {
  [k: string]: JsonValue;
}
export type JsonArray = JsonValue[];

type AnySignal<T = unknown> = ReadonlySignal<T> | Signal<T>;

/** Recursively unwraps signals and converts to JSON-like shapes. */
export type Jsonify<T> =
  // unwrap preact signals
  T extends AnySignal<infer U>
    ? Jsonify<U>
    : // primitives
      T extends string | number | boolean | null
      ? T
      : T extends undefined
        ? never
        : // common non-JSON types -> strings
          T extends bigint
          ? string
          : T extends Date
            ? string
            : T extends RegExp
              ? string
              : // arrays, sets, maps
                T extends Array<infer U>
                ? Jsonify<U>[]
                : T extends Set<infer U>
                  ? Jsonify<U>[]
                  : T extends Map<infer K, infer V>
                    ? [Jsonify<K>, Jsonify<V>][]
                    : // objects: drop undefined properties (like JSON.stringify)
                      T extends object
                      ? {
                          [K in keyof T as undefined extends T[K]
                            ? never
                            : K]: Jsonify<T[K]>;
                        }
                      : never;

/* ------------ Runtime: unwrap to JSON-like data ------------ */

export function unwrapSignalsDeep<T>(input: T): Jsonify<T> {
  const seen = new WeakMap<object, any>();

  const isSignalLike = (x: any): x is AnySignal<any> =>
    !!x && typeof x === "object" && typeof (x as any).peek === "function";

  const visit = (val: any): any => {
    if (isSignalLike(val)) return visit(val.peek());

    if (val === null) return null;
    const t = typeof val;

    if (t === "string" || t === "number" || t === "boolean") return val;
    if (t === "bigint") return String(val);
    if (t === "function" || t === "symbol" || t === "undefined")
      return undefined;

    if (val instanceof Date) return val.toISOString();
    if (val instanceof RegExp) return val.source;

    if (Array.isArray(val)) {
      // JSON.stringify turns undefined in arrays into null
      return val.map((v) => {
        const u = visit(v);
        return u === undefined ? null : u;
      });
    }

    if (val instanceof Set) {
      return Array.from(val, (v) => visit(v));
    }

    if (val instanceof Map) {
      // Represent maps as array of [key, value] entries
      return Array.from(val.entries(), ([k, v]) => [visit(k), visit(v)]);
    }

    if (val && typeof val === "object") {
      if (seen.has(val)) return "[Circular]"; // avoid infinite loops
      const out: Record<string, unknown> = {};
      seen.set(val, out);
      for (const [k, v] of Object.entries(val)) {
        const u = visit(v);
        if (u !== undefined) out[k] = u; // omit undefined properties (JSON behavior)
      }
      return out;
    }

    return undefined;
  };

  return visit(input) as Jsonify<T>;
}

export const formatValue = format(".3~");

const divisions: Array<{ amount: number; name: Intl.RelativeTimeFormatUnit }> =
  [
    { amount: 60, name: "second" },
    { amount: 60, name: "minute" },
    { amount: 24, name: "hour" },
    { amount: 7, name: "day" },
    { amount: 4.34524, name: "week" },
    { amount: 12, name: "month" },
    { amount: Infinity, name: "year" },
  ];

export const deltaTime = (date: Date) => {
  const now = new Date();
  const diffMs = date.getTime() - now.getTime(); // positive = future, negative = past
  const diffSeconds = Math.round(diffMs / 1000);

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  let duration = diffSeconds;

  for (let i = 0; i < divisions.length; i++) {
    if (Math.abs(duration) < divisions[i].amount) {
      return rtf.format(Math.round(duration), divisions[i].name);
    }
    duration /= divisions[i].amount;
  }
};

export interface ILIFECYCLE {
  stage: string;
  color: string;
  count: number;
  details: string;
  members: number; // Mock field just for wireframe
}

export const LIFECYCLES: ILIFECYCLE[] = [
  {
    stage: "Draft",
    color: "#9CA3AF",
    count: 5,
    details:
      "Draft Signals are Private to Author by Default.  Manually add team members to collaborate.",
    members: 0,
  },
  {
    stage: "Candidate",
    color: "#3B82F6",
    count: 12,
    details:
      "Candidate Signals are viewable by all team members and ready for review.",
    members: 4,
  },
  {
    stage: "Approved",
    color: "#10B981",
    count: 8,
    details:
      "Approved Signals are ready for production and can be used in research and analysis.  Manually allow sharing with other teams or the entire organization.",
    members: 10,
  },
  {
    stage: "Production",
    color: "#F59E0B",
    count: 3,
    details:
      "Production Signals are actively used and visible to all teams within the organization.  Manually request access to use external team signals in your research and analysis.",
    members: 14,
  },
];

export interface IAction {
  title: string;
  requestedBy: IUser;
  icon: JSX.Element;
  for?: string;
}
