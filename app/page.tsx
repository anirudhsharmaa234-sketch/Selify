import { Starfield } from "@/components/starfield"
import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { Realms } from "@/components/realms"
import { Philosophy } from "@/components/philosophy"
import { Forms } from "@/components/forms"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"

export default function Page() {
  return (
    <>
      <Starfield />
      <SiteNav />
      <main>
        <Hero />
        <Realms />
        <Philosophy />
        <Forms />
        <Gallery />
        <Contact />
      </main>
    </>
  )
}
