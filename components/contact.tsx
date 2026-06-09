"use client"

import { useState } from "react"

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="contact" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-xl">
        <div className="rounded-lg border border-border/60 bg-card/40 p-8 backdrop-blur-sm sm:p-10">
          <div className="text-center">
            <h2 className="text-balance text-4xl font-bold text-foreground sm:text-5xl">
              Join the Sect
            </h2>
            <p className="mt-3 text-pretty text-lg text-muted-foreground">
              Connect with fellow cultivators and begin your ascension
            </p>
          </div>

          {submitted ? (
            <p className="mt-10 rounded-md border border-accent/40 bg-background/40 px-6 py-8 text-center text-xl italic text-accent">
              {'"Your path has been recorded. The heavens take notice."'}
            </p>
          ) : (
            <form
              className="mt-8 flex flex-col gap-5"
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
            >
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="font-heading text-xs tracking-[0.2em] text-muted-foreground uppercase"
                >
                  Cultivator Name
                </label>
                <input
                  id="name"
                  required
                  placeholder="Your name"
                  className="rounded-md border border-input bg-background/50 px-4 py-3 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="font-heading text-xs tracking-[0.2em] text-muted-foreground uppercase"
                >
                  Spiritual Pathway
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="rounded-md border border-input bg-background/50 px-4 py-3 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="font-heading text-xs tracking-[0.2em] text-muted-foreground uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Share your cultivation goals..."
                  className="resize-none rounded-md border border-input bg-background/50 px-4 py-3 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent"
                />
              </div>

              <button
                type="submit"
                className="font-heading mt-2 rounded-md bg-primary px-6 py-3 text-sm tracking-[0.25em] text-primary-foreground uppercase transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_oklch(0.55_0.19_25/0.5)]"
              >
                Send Message
              </button>
            </form>
          )}

          <p className="mt-10 text-center text-sm text-muted-foreground">
            © 2024 Cultivation Journey. All paths lead to power.
          </p>
        </div>
      </div>
    </section>
  )
}
