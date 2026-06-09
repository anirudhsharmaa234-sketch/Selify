export function Hero() {
  return (
    <section
      id="journey"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      {/* blood moon */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -z-[1] h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.35_0.15_25/0.5),oklch(0.2_0.08_25/0.2)_45%,transparent_70%)] blur-2xl"
      />

      <h1 className="glow-ember bg-gradient-to-b from-accent via-primary to-primary/40 bg-clip-text text-[20vw] leading-[0.82] font-black tracking-tight text-transparent sm:text-[16vw] lg:text-[13rem]">
        FANG
        <br />
        YUAN
      </h1>

      <p className="font-heading mt-8 text-lg tracking-[0.35em] text-foreground/90 uppercase sm:text-2xl">
        The Demon That Defies Heaven
      </p>

      <p className="mt-5 max-w-md rounded-md border border-border/60 bg-background/40 px-5 py-2 text-xl italic text-accent backdrop-blur-sm sm:text-2xl">
        {'"Fate is merely a cage for the weak."'}
      </p>

      <a
        href="#realms"
        aria-label="Scroll to begin"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-accent/80 transition-transform hover:translate-y-1"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-bounce"
          aria-hidden
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </a>
    </section>
  )
}
