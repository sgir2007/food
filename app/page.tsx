import { Header } from "@/components/cafe/header"
import { Hero } from "@/components/cafe/hero"
import { Concept } from "@/components/cafe/concept"
import { Menu } from "@/components/cafe/menu"
import { FAQ } from "@/components/cafe/faq"
import { InstagramSection } from "@/components/cafe/instagram"
import { Access } from "@/components/cafe/access"
import { CalendarSection } from "@/components/cafe/calendar-section"
import { Footer } from "@/components/cafe/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Concept />
      <Menu />
      <CalendarSection />
      <Access />
      <FAQ />
      <InstagramSection />
      <Footer />
    </main>
  )
}
