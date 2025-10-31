"use client"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="hero" className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-semibold">
          Welcome to Interlink
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6 text-foreground">
          Connect, Create,
          <span className="block text-primary">Collaborate</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground mb-8">
          Join a vibrant community of makers, coders, artists, and thinkers. Explore many dynamic departments and expand
          your skills.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8"
            onClick={() => { window.location.hash = "#departments"; }}
            type="button"
          >
            Explore Departments
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary/5 text-base px-8 bg-transparent"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}
