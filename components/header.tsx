"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <nav className="h-16 flex items-center justify-between border-b border-transparent">
        <div className="flex items-center h-full">
          <Link 
            href="/" 
            className="h-full px-6 flex items-center border-r border-border font-mono text-sm font-medium tracking-tight text-foreground uppercase"
          >
            COMFORTBAU
          </Link>
          <span className="hidden md:flex h-full px-6 items-center border-r border-border font-mono text-xs text-muted-foreground uppercase tracking-wider">
            Trockenbau & Innenausbau
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center h-full">
          <Link
            href="#ueber-uns"
            className="h-full px-6 flex items-center border-l border-border text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            Über uns
          </Link>
          <Link
            href="#galerie"
            className="h-full px-6 flex items-center border-l border-border text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            Galerie
          </Link>
          <Link
            href="#kontakt"
            className="h-full px-6 flex items-center border-l border-border bg-[#42210b] text-white text-sm font-medium hover:bg-[#42210b]/90 transition-colors"
          >
            Kontakt
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden h-full px-6 flex items-center border-l border-border text-foreground hover:bg-secondary transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menü öffnen"
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <Link
            href="#ueber-uns"
            className="block px-6 py-4 border-b border-border text-foreground hover:bg-secondary transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Über uns
          </Link>
          <Link
            href="#galerie"
            className="block px-6 py-4 border-b border-border text-foreground hover:bg-secondary transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Galerie
          </Link>
          <Link
            href="#kontakt"
            className="block px-6 py-4 bg-[#42210b] text-white font-medium"
            onClick={() => setIsMenuOpen(false)}
          >
            Kontakt
          </Link>
        </div>
      )}
    </header>
  )
}
