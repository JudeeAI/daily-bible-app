export default function MarketingPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-28">
      <section aria-labelledby="welcome-title">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-sage">
          A daily practice of Scripture
        </p>
        <h1
          id="welcome-title"
          className="max-w-3xl font-display text-5xl font-medium leading-[1.05] tracking-[-0.035em] text-ink sm:text-6xl lg:text-7xl"
        >
          Understand Scripture. <span className="text-slate">Remember it.</span>
        </h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-slate sm:text-lg">
          A structured, peaceful place to build a daily Bible-learning habit
          through short lessons, thoughtful context, and active recall.
        </p>
      </section>

      <aside className="rounded-[2rem] border border-lamp/30 bg-lamp/5 p-8 shadow-[0_24px_80px_rgba(32,54,58,0.08)] sm:p-10">
        <div className="mb-8 h-px w-12 bg-lamp" aria-hidden="true" />
        <figure>
          <blockquote className="font-display text-3xl font-medium leading-[1.25] tracking-[-0.02em] text-ink sm:text-4xl">
            <p>
              “Your word is a lamp to my feet and a light to my path.”
            </p>
          </blockquote>
          <figcaption className="mt-6 font-mono text-sm tracking-wide text-clay">
            PSALM 119:105
          </figcaption>
        </figure>
        <div className="mt-10 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-sage/25" />
          <span className="h-3 w-3 rounded-full border-2 border-lamp bg-parchment" />
          <span className="h-px flex-1 bg-sage/25" />
        </div>
      </aside>
    </div>
  );
}
