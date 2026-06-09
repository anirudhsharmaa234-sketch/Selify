"use client"

import { useState } from "react"
import { Sprout, Moon, Sparkles, Flame } from "lucide-react"

const forms = [
  {
    name: "Young Cultivator",
    stage: "Foundation Establishment",
    desc: "Begin your journey on the path of cultivation",
    Icon: Sprout,
  },
  {
    name: "Wanderer",
    stage: "Core Formation",
    desc: "Traverse realms and seek enlightenment",
    Icon: Moon,
  },
  {
    name: "Immortal Ascendant",
    stage: "Immortal Ascension",
    desc: "Transcend mortality and touch the heavens",
    Icon: Sparkles,
  },
  {
    name: "Shadow Sovereign",
    stage: "Demon Lord",
    desc: "Master the forbidden paths",
    Icon: Flame,
  },
]

export function Forms() {
  const [active, setActive] = useState(0)
  const current = forms[active]

  return (
    <section id="forms" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-balance text-4xl font-bold text-foreground sm:text-6xl">
          Choose Your Form
        </h2>
        <p className="mt-4 text-xl text-muted-foreground">
          Each form represents a different path of cultivation
        </p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {forms.map((form, i) => {
            const isActive = i === active
            return (
              <button
                key={form.name}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className={`flex flex-col items-center gap-3 rounded-lg border p-6 text-center transition-all duration-300 ${
                  isActive
                    ? "border-accent bg-card shadow-[0_0_30px_oklch(0.78_0.13_75/0.25)]"
                    : "border-border/60 bg-card/40 hover:border-accent/50 hover:bg-card/60"
                }`}
              >
                <form.Icon
                  className={`size-9 transition-colors ${
                    isActive ? "text-accent" : "text-primary"
                  }`}
                  strokeWidth={1.5}
                  aria-hidden
                />
                <h3 className="font-heading text-lg tracking-wide text-foreground">
                  {form.name}
                </h3>
                <p className="font-heading text-xs tracking-[0.15em] text-accent uppercase">
                  {form.stage}
                </p>
                <p className="text-base text-muted-foreground">{form.desc}</p>
              </button>
            )
          })}
        </div>

        <div className="mt-12 rounded-lg border border-accent/40 bg-card/50 px-8 py-8 backdrop-blur-sm">
          <p className="font-heading text-xs tracking-[0.4em] text-muted-foreground uppercase">
            Current Path
          </p>
          <h3 className="font-heading mt-3 text-3xl tracking-wide text-accent">
            {current.name}
          </h3>
          <p className="mt-2 text-lg text-foreground/80">{current.desc}</p>
        </div>
      </div>
    </section>
  )
}
