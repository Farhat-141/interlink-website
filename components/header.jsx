"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 header-background border-b border-border">
      <nav className="font-bold max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <a className="flex items-center gap-2 cursor-pointer" href="#hero">
          <Image
            src="/images/icon.png"
            alt="Interlink Logo"
            width={35}
            height={10}
            className="w-auto"
          />
          <span className="text-3xl font-bold text-foreground logo-color">Inter<span className="logo-span-color">link</span></span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-foreground hover:text-primary transition-colors">
            About
          </a>
          <a href="#departments" className="text-foreground hover:text-primary transition-colors">
            Departments
          </a>
          <a href="#newsletter" className="text-foreground hover:text-primary transition-colors">
            Newsletter
          </a>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Join Us</Button>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border p-4 md:hidden flex flex-col gap-4">
            <a href="#about" className="text-foreground hover:text-primary">
              About
            </a>
            <a href="#departments" className="text-foreground hover:text-primary">
              Departments
            </a>
            <a href="#newsletter" className="text-foreground hover:text-primary">
              Newsletter
            </a>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Join Us</Button>
          </div>
        )}
      </nav>
    </header>
  )
}
