import "server-only";
import * as mock from "./mock-data";
import type { Category, Enquiry, Product, Settings } from "./types";

/**
 * Demo store: a working copy of mock-data.ts kept in server memory.
 * Admin edits change this copy so reviewers can try every screen, and it
 * resets to mock-data.ts whenever the server restarts or redeploys.
 */
type Store = { settings: Settings; categories: Category[]; products: Product[]; enquiries: Enquiry[]; seq: number };

const g = globalThis as unknown as { __vfStore?: Store };

export function store(): Store {
  if (!g.__vfStore) {
    g.__vfStore = {
      settings: structuredClone(mock.settings),
      categories: structuredClone(mock.categories),
      products: structuredClone(mock.products),
      enquiries: structuredClone(mock.enquiries),
      seq: 1,
    };
  }
  return g.__vfStore;
}

/** Short unique id for records created in the demo. */
export function newId(prefix: string) {
  const s = store();
  return `${prefix}-${Date.now().toString(36)}-${s.seq++}`;
}
