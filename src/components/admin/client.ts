"use client";

/** JSON fetch for admin APIs that throws a readable error. */
export async function api<T = unknown>(url: string, method = "GET", body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) {
    window.location.href = "/admin/login";
    throw new Error("Signed out");
  }
  if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
  return data as T;
}

/** Resize + convert a phone photo to WebP before upload: a 6 MB camera photo
 *  becomes ~200 KB, which keeps uploads fast on mobile data and the site light. */
export async function compressImage(file: File, maxSide = 1600, quality = 0.82): Promise<Blob> {
  if (!file.type.startsWith("image/")) throw new Error("Choose a photo file.");
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", quality));
  if (blob && blob.type === "image/webp") return blob;
  const jpg = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", quality));
  return jpg ?? file;
}

export async function uploadPhoto(file: File, folder: "products" | "categories" = "products"): Promise<string> {
  const blob = await compressImage(file);
  const fd = new FormData();
  fd.append("file", new File([blob], "photo", { type: blob.type }));
  fd.append("folder", folder);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Upload failed. Try again.");
  return data.url as string;
}
