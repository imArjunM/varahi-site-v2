import { fail, ok, readJson, refreshCatalog } from "@/lib/api";
import { store } from "@/lib/store";

/** Raise or lower prices by a percentage, for one category or everything.
 *  Useful when the flower market moves (festivals, wedding season). */
export async function POST(req: Request) {
  const body = await readJson(req);
  const percent = Number(body.percent);
  const roundTo = [1, 5, 10].includes(Number(body.roundTo)) ? Number(body.roundTo) : 10;
  const categoryId = typeof body.categoryId === "string" ? body.categoryId : "all";
  if (!Number.isFinite(percent) || percent === 0 || percent < -90 || percent > 300) {
    return fail("Enter a percentage between -90 and 300.");
  }
  const factor = 1 + percent / 100;
  const round = (n: number) => Math.max(roundTo, Math.round((n * factor) / roundTo) * roundTo);

  const targets = store().products.filter((p) => categoryId === "all" || p.categoryId === categoryId);
  const now = new Date().toISOString();
  for (const p of targets) {
    p.options = p.options.map((o) => ({ ...o, price: round(o.price) }));
    p.price = p.options.length ? p.options[0].price : round(p.price);
    p.updatedAt = now;
  }
  refreshCatalog();
  return ok({ updated: targets.length });
}
