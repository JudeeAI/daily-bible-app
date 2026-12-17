"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[65vh] w-full max-w-2xl flex-col items-start justify-center px-5 py-16 sm:px-8">
      <p className="font-mono text-sm uppercase tracking-[0.18em] text-clay">
        Page error
      </p>
      <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-ink sm:text-5xl">
        We couldn’t load this page.
      </h1>
      <p className="mt-5 max-w-lg leading-7 text-slate">
        Something interrupted the request. Try again, or return home and start
        from the beginning.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-lamp px-6 py-3 text-sm font-semibold text-ink hover:bg-lamp/90"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink hover:border-ink/40"
        >
          Return home
        </Link>
      </div>
    </section>
  );
}
