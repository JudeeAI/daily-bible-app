import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] w-full max-w-2xl flex-col items-start justify-center px-5 py-16 sm:px-8">
      <p className="font-mono text-sm uppercase tracking-[0.18em] text-clay">
        404 · Not found
      </p>
      <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-ink sm:text-5xl">
        This page isn’t on the path.
      </h1>
      <p className="mt-5 max-w-lg leading-7 text-slate">
        The address may be incorrect, or the page may have moved. Return home
        to continue from familiar ground.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-parchment hover:bg-slate"
      >
        Return home
      </Link>
    </section>
  );
}
