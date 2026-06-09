"use client"

import { useState } from "react"
import {
  Moon,
  Bug,
  Swords,
  Zap,
  Castle,
  Link2,
  Skull,
  BookOpen,
} from "lucide-react"

const categories = [
  "All",
  "Realms",
  "Technique",
  "Artifact",
  "Phenomenon",
  "Location",
  "Philosophy",
] as const

const items = [
  { title: "Blood Moon Rising", category: "Realms", Icon: Moon },
  { title: "Gu Cultivation", category: "Technique", Icon: Bug },
  { title: "Flying Sword", category: "Artifact", Icon: Swords },
  { title: "Tribulation Thunder", category: "Phenomenon", Icon: Zap },
  { title: "Heavenly Gate", category: "Location", Icon: Castle },
  { title: "Soul Binding", category: "Technique", Icon: Link2 },
  { title: "Demonic Path", category: "Philosophy", Icon: Skull },
  { title: "Eternal Library", category: "Location", Icon: BookOpen },
]

export function Gallery() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All")
  const visible =
    filter === "All" ? items : items.filter((i) => i.category === filter)

  return (
    <section id="gallery" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-bold text-foreground sm:text-6xl">
            Legendary Artifacts
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-xl text-muted-foreground">
            Explore the most powerful artifacts and locations throughout the
            cultivation universe
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`font-heading rounded-full border px-4 py-1.5 text-xs tracking-[0.15em] uppercase transition-colors ${
                filter === cat
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border/60 text-muted-foreground hover:border-accent/50 hover:text-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col items-center gap-4 rounded-lg border border-border/60 bg-card/40 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-card/60"
            >
              <span className="flex size-16 items-center justify-center rounded-full border border-border/60 bg-background/50 transition-colors group-hover:border-accent/60">
                <item.Icon
                  className="size-7 text-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </span>
              <h3 className="font-heading text-xl tracking-wide text-foreground">
                {item.title}
              </h3>
              <p className="font-heading text-xs tracking-[0.2em] text-muted-foreground uppercase">
                {item.category}
              </p>
              <button
                type="button"
                className="font-heading mt-2 rounded-full border border-primary/50 px-5 py-1.5 text-xs tracking-[0.2em] text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Explore
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
