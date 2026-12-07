import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-page flex min-h-[70vh] max-w-lg flex-col items-center justify-center text-center">
      <p className="font-display text-6xl text-marigold">404</p>
      <h1 className="mt-3 font-display text-3xl text-leaf">This page has wilted</h1>
      <p className="mt-2 text-[15px] text-muted">The product or page you were looking for has moved or is no longer listed.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/shop" className="btn-primary">Browse flowers</Link>
        <Link href="/" className="btn-ghost">Go home</Link>
      </div>
    </main>
  );
}
