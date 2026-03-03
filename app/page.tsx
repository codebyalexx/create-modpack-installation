import { Hero } from "@/components/hero"
import { StepsSection } from "@/components/steps-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <StepsSection />
      <Footer />
    </div>
  )
}
