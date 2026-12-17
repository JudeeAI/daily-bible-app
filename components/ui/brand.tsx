import Link from "next/link";

function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      className="h-8 w-8 text-lamp"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 7h8M13 7V4h6v3" />
      <path d="M9.5 11h13l-1 15h-11l-1-15Z" />
      <path d="M16 11v15M12 14h8M16 26v3" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link
      href="/"
      aria-label="Daily Bible home"
      className="inline-flex items-center gap-3 rounded-sm"
    >
      <BrandMark />
      <span className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
        Daily Bible
      </span>
    </Link>
  );
}
