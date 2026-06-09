"use client"

import { useEffect, useState } from "react"

const links = [
  { label: "Journey", href: "#journey" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Forms", href: "#forms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`flex items-center gap-1 rounded-full border px-2 py-1.5 transition-all duration-500 sm:gap-2 sm:px-3 ${
          scrolled
            ? "border-border bg-background/80 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
        aria-label="Primary"
      >
        <ul className="flex items-center gap-0.5 sm:gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-heading rounded-full px-3 py-1.5 text-xs tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-accent sm:text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
