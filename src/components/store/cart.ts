"use client";

import { useSyncExternalStore } from "react";

export type CartLine = {
  key: string; // productId + option
  productId: string;
  slug: string;
  name: string;
  image: string;
  option: string | null;
  unit: string;
  price: number;
  qty: number;
};

const KEY = "vf-cart-v1";
const EMPTY: CartLine[] = [];
let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();
const addListeners = new Set<(line: CartLine) => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    lines = Array.isArray(parsed) ? parsed : [];
  } catch {
    lines = [];
  }
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      listeners.forEach((l) => l());
    }
  });
}

export const cart = {
  add(item: Omit<CartLine, "key" | "qty">, qty = 1) {
    load();
    const key = `${item.productId}::${item.option ?? ""}`;
    const existing = lines.find((l) => l.key === key);
    const next = existing
      ? lines.map((l) => (l.key === key ? { ...l, ...item, qty: Math.min(99, l.qty + qty) } : l))
      : [...lines, { ...item, key, qty }];
    commit(next);
    const line = next.find((l) => l.key === key)!;
    addListeners.forEach((l) => l(line));
  },
  setQty(key: string, qty: number) {
    load();
    commit(qty <= 0 ? lines.filter((l) => l.key !== key) : lines.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l)));
  },
  remove(key: string) {
    load();
    commit(lines.filter((l) => l.key !== key));
  },
  clear() {
    commit([]);
  },
  onAdd(fn: (line: CartLine) => void) {
    addListeners.add(fn);
    return () => {
      addListeners.delete(fn);
    };
  },
};

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return lines;
    },
    () => EMPTY,
  );
}

export function cartCount(l: CartLine[]) {
  return l.reduce((n, x) => n + x.qty, 0);
}

export function cartTotal(l: CartLine[]) {
  return l.reduce((n, x) => n + x.qty * x.price, 0);
}
