"use client"

import React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, Send } from "lucide-react"

export function Footer() {
  const [formData, setFormData] = useState({
    vorname: "",
    nachname: "",
    email: "",
    nachricht: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Vielen Dank für Ihre Nachricht! Wir melden uns in Kürze.")
    setFormData({ vorname: "", nachname: "", email: "", nachricht: "" })
  }

  return (
    <footer id="kontakt">
      {/* Section Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-border">
        <div className="col-span-2 md:col-span-1 p-6 border-r border-border">
          <span className="font-mono text-xs text-[#a67d52] uppercase tracking-widest">
            05
          </span>
        </div>
        <div className="col-span-2 md:col-span-3 p-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
            Kontakt
          </h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 border-b border-border">
        {/* Contact Info */}
        <div className="p-8 md:p-12 lg:p-16 border-r border-border">
          <h3 className="text-xl font-semibold text-foreground">
            Anrufen
          </h3>
          <p className="mt-4 text-muted-foreground leading-relaxed max-w-md">
            Rufen Sie uns an oder schreiben Sie uns eine E-Mail. Wir antworten
            in der Regel innerhalb von 24 Stunden.
          </p>

          <div className="mt-10 space-y-1">
            <Link
              href="tel:+4917644407710"
              className="flex items-center gap-4 p-4 border border-border hover:bg-secondary transition-colors group"
            >
              <div className="w-10 h-10 border border-border flex items-center justify-center group-hover:border-[#42210b] transition-colors">
                <Phone className="w-4 h-4 text-foreground group-hover:text-[#42210b] transition-colors" />
              </div>
              <span className="font-mono text-sm text-foreground">+49 176 44407710</span>
            </Link>
            <Link
              href="mailto:info@comfortbau24.de"
              className="flex items-center gap-4 p-4 border border-border border-t-0 hover:bg-secondary transition-colors group"
            >
              <div className="w-10 h-10 border border-border flex items-center justify-center group-hover:border-[#42210b] transition-colors">
                <Mail className="w-4 h-4 text-foreground group-hover:text-[#42210b] transition-colors" />
              </div>
              <span className="font-mono text-sm text-foreground">info@comfortbau24.de</span>
            </Link>
          </div>

          {/* Logo Section */}
          <div className="mt-16 pt-8 border-t border-border">
            <div className="font-mono text-xl font-medium text-foreground tracking-tight uppercase">
              COMFORTBAU
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Ihr zuverlässiger Partner für Trockenbau und Innenausbau.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="p-8 md:p-12 lg:p-16 bg-[#f5f5f5]">
          <h3 className="text-xl font-semibold text-foreground">
            Kontaktieren
          </h3>
          <p className="mt-4 text-muted-foreground">
            Schreiben Sie uns eine Nachricht.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="vorname"
                  className="font-mono text-xs text-muted-foreground uppercase tracking-wider"
                >
                  Vorname
                </Label>
                <Input
                  id="vorname"
                  placeholder="Ihr Vorname"
                  value={formData.vorname}
                  onChange={(e) =>
                    setFormData({ ...formData, vorname: e.target.value })
                  }
                  className="h-12 border-border focus:border-[#42210b] focus:ring-[#42210b]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="nachname"
                  className="font-mono text-xs text-muted-foreground uppercase tracking-wider"
                >
                  Nachname
                </Label>
                <Input
                  id="nachname"
                  placeholder="Ihr Nachname"
                  value={formData.nachname}
                  onChange={(e) =>
                    setFormData({ ...formData, nachname: e.target.value })
                  }
                  className="h-12 border-border focus:border-[#42210b] focus:ring-[#42210b]"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="font-mono text-xs text-muted-foreground uppercase tracking-wider"
              >
                E-Mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Ihre E-Mail-Adresse"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="h-12 border-border focus:border-[#42210b] focus:ring-[#42210b]"
                required
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="nachricht"
                className="font-mono text-xs text-muted-foreground uppercase tracking-wider"
              >
                Nachricht
              </Label>
              <Textarea
                id="nachricht"
                placeholder="Ihre Nachricht..."
                value={formData.nachricht}
                onChange={(e) =>
                  setFormData({ ...formData, nachricht: e.target.value })
                }
                className="min-h-[120px] border-border focus:border-[#42210b] focus:ring-[#42210b] resize-none"
                required
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="h-14 px-8 text-sm font-medium bg-foreground text-background hover:bg-foreground/90"
            >
              <Send className="w-4 h-4 mr-3" />
              Nachricht senden
            </Button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4">
        <div className="col-span-2 p-6 border-r border-border">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} COMFORTBAU
          </p>
        </div>
        <div className="p-6 border-r border-border">
          <Link
            href="#"
            className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Impressum
          </Link>
        </div>
        <div className="p-6">
          <Link
            href="#"
            className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Datenschutz
          </Link>
        </div>
      </div>
    </footer>
  )
}
