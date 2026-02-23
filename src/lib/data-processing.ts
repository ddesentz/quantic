import type { ReadonlySignal, Signal } from "@preact/signals-react";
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
