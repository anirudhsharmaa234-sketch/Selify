const quotes = [
  { text: '"Fate is merely a cage for the weak."', source: "The Demon Path" },
  { text: '"The Dao does not care for justice."', source: "Ancient Wisdom" },
  { text: '"Strength is the only eternal truth."', source: "War Philosophy" },
  {
    text: '"Only those willing to sacrifice everything can grasp eternity."',
    source: "The Ascended",
  },
]

export function Philosophy() {
  return (
    <section id="philosophy" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-bold text-foreground sm:text-6xl">
            Philosophy of Power
          </h2>
          <span aria-hidden className="mt-6 block text-2xl text-accent/70">
            ✦
          </span>
          <p className="font-heading mt-4 text-sm tracking-[0.3em] text-muted-foreground uppercase">
            The Balance
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {quotes.map((q) => (
            <figure
              key={q.source}
              className="flex flex-col justify-between rounded-lg border border-border/60 bg-card/40 p-8 backdrop-blur-sm transition-all hover:border-accent/50 hover:bg-card/60"
            >
              <blockquote className="text-pretty text-2xl leading-snug text-foreground/90 italic">
                {q.text}
              </blockquote>
              <figcaption className="font-heading mt-6 text-sm tracking-[0.2em] text-accent uppercase">
                — {q.source}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
