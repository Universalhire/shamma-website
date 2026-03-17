import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-14 text-center">
      <p className="text-[13px] text-fg-faint">404</p>
      <h1 className="mt-4 text-[28px] font-medium tracking-tight">Page not found</h1>
      <p className="mt-3 text-[15px] text-fg-muted">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/" className="mt-8 rounded-full border border-border px-5 py-2 text-[13px] font-medium transition-colors hover:bg-card-hover">Go home</Link>
    </section>
  );
}
