import type { EnquiryStatus } from "@/lib/types";

const styles: Record<EnquiryStatus, string> = {
  new: "bg-kumkum-soft text-kumkum",
  contacted: "bg-marigold-soft text-[#8a5a00]",
  confirmed: "bg-leaf-soft text-leaf",
  completed: "bg-[#ece9e1] text-ink/70",
  cancelled: "bg-[#ece9e1] text-ink/50 line-through",
};

export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ${styles[status]}`}>{status}</span>;
}
