const realms = [
  {
    name: "Mortal Realm",
    desc: "Where the weak are born and the strong are forged",
  },
  {
    name: "Immortal Realm",
    desc: "The path of cultivation begins here",
  },
  {
    name: "Venerable Realm",
    desc: "Only legends dare enter these halls",
  },
]

function Divider() {
  return (
    <span aria-hidden className="text-2xl text-accent/70">
      ✦
    </span>
  )
}

export function Realms() {
  return (
    <section id="realms" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-balance text-4xl font-bold text-foreground sm:text-6xl">
          The Three Realms
        </h2>

        <div className="mt-16 flex flex-col items-center gap-8">
          {realms.map((realm, i) => (
            <div key={realm.name} className="flex flex-col items-center gap-8">
              <Divider />
              <div
                className="group rounded-lg border border-border/60 bg-card/40 px-8 py-6 backdrop-blur-sm transition-colors hover:border-accent/50"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <h3 className="font-heading text-2xl tracking-wide text-accent sm:text-3xl">
                  {realm.name}
                </h3>
                <p className="mt-2 max-w-sm text-lg text-muted-foreground">
                  {realm.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-16 text-2xl leading-relaxed text-pretty text-foreground/80 italic sm:text-3xl">
          {'"The world does not reward kindness.'}
          <br />
          {'It rewards strength."'}
        </p>
      </div>
    </section>
  )
}
