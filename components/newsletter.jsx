"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState("idle")
  const [message, setMessage] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setStatus("idle")

    try {
      // Placeholder for newsletter integration
      // Replace with actual newsletter service integration (Mailchimp, Brevo, Buttondown, etc.)
      console.log("Newsletter signup:", email)

      // Simulated API call - replace with real endpoint
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setStatus("success")
      setMessage("Thanks for signing up! Check your email for confirmation.")
      setEmail("")

      // Reset message after 5 seconds
      setTimeout(() => {
        setStatus("idle")
        setMessage("")
      }, 5000)
    } catch (error) {
      setStatus("error")
      setMessage("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="newsletter" className="py-20 sm:py-28 bg-primary text-primary-foreground">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Stay Connected</h2>
        <p className="text-lg mb-8 opacity-90">
          Get the latest updates, event announcements, and exclusive content delivered to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-primary-foreground text-foreground placeholder:text-muted-foreground border-0"
            disabled={isLoading}
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8"
          >
            {isLoading ? "Subscribing..." : "Subscribe"}
          </Button>
        </form>

        {/* Status messages */}
        {status === "success" && <p className="mt-4 text-accent font-semibold animate-in fade-in">{message}</p>}
        {status === "error" && <p className="mt-4 text-red-200 font-semibold">{message}</p>}
      </div>
    </section>
  )
}
