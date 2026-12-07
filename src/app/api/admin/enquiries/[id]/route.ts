import { fail, ok, readJson, str } from "@/lib/api";
import { store } from "@/lib/store";
import { ENQUIRY_STATUSES, type EnquiryStatus } from "@/lib/types";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const e = store().enquiries.find((x) => x.id === id);
  if (!e) return fail("Enquiry not found.", 404);
  const body = await readJson(req);
  if ("status" in body) {
    if (!ENQUIRY_STATUSES.some((s) => s.value === body.status)) return fail("Unknown status.");
    e.status = body.status as EnquiryStatus;
  }
  if ("adminNote" in body) e.adminNote = str(body.adminNote, 1000);
  return ok({ ok: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const s = store();
  s.enquiries = s.enquiries.filter((x) => x.id !== id);
  return ok({ ok: true });
}
