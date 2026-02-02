import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="pt-16 min-h-screen border-b border-border">
      <div className="grid lg:grid-cols-2 min-h-[calc(100vh-64px)]">
        {/* Left Side - Typography */}
        <div className="flex flex-col justify-between p-8 md:p-12 lg:p-16 border-r border-border">
          <div className="pt-8 lg:pt-16">
            <span className="font-mono text-xs text-[#a67d52] uppercase tracking-widest">
              Ihr Partner für Trockenbau
            </span>
            <h1 className="mt-8 text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight text-foreground leading-[1.05]">
              Geometrie
              <br />
              des Komforts.
            </h1>
            <p className="mt-8 text-lg text-muted-foreground max-w-md leading-relaxed">
              Präzision trifft Handwerk. Wir verwandeln Ihre Räume mit höchster
              Sorgfalt und jahrelanger Erfahrung.
            </p>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="h-14 px-8 text-sm font-medium bg-foreground text-background hover:bg-foreground/90"
            >
              <Link href="tel:+4917644407710">
                <Phone className="w-4 h-4 mr-3" />
                Anrufen
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 px-8 text-sm font-medium border-border hover:bg-secondary bg-transparent"
            >
              <Link href="#kontakt">
                Kontaktieren
                <ArrowRight className="w-4 h-4 ml-3" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Right Side - Visual */}
        <div className="relative bg-[#e5e5e5] flex items-center justify-center overflow-hidden">
          {/* Blueprint Grid Pattern */}
          <div className="absolute inset-0 opacity-30">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#a3a3a3" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          {/* Technical Drawing Illustration */}
          <div className="relative z-10 p-8 md:p-16">
            <svg viewBox="0 0 300 400" className="w-full max-w-sm h-auto">
              {/* Drywall joint illustration */}
              <rect x="50" y="50" width="200" height="300" fill="none" stroke="#737373" strokeWidth="1"/>
              <line x1="150" y1="50" x2="150" y2="350" stroke="#42210b" strokeWidth="2"/>
              <line x1="50" y1="200" x2="250" y2="200" stroke="#737373" strokeWidth="0.5" strokeDasharray="4"/>
              
              {/* Dimension lines */}
              <line x1="30" y1="50" x2="30" y2="350" stroke="#737373" strokeWidth="0.5"/>
              <line x1="25" y1="50" x2="35" y2="50" stroke="#737373" strokeWidth="0.5"/>
              <line x1="25" y1="350" x2="35" y2="350" stroke="#737373" strokeWidth="0.5"/>
              
              <line x1="50" y1="370" x2="250" y2="370" stroke="#737373" strokeWidth="0.5"/>
              <line x1="50" y1="365" x2="50" y2="375" stroke="#737373" strokeWidth="0.5"/>
              <line x1="250" y1="365" x2="250" y2="375" stroke="#737373" strokeWidth="0.5"/>
              
              {/* Detail circle */}
              <circle cx="150" cy="200" r="30" fill="none" stroke="#a67d52" strokeWidth="1"/>
              <circle cx="150" cy="200" r="35" fill="none" stroke="#a67d52" strokeWidth="0.5" strokeDasharray="2"/>
              
              {/* Labels */}
              <text x="150" y="390" textAnchor="middle" className="font-mono text-[10px] fill-muted-foreground">200 cm</text>
              <text x="15" y="200" textAnchor="middle" transform="rotate(-90, 15, 200)" className="font-mono text-[10px] fill-muted-foreground">300 cm</text>
            </svg>
            
            <div className="mt-8 text-center">
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                Detail A - Fugenverspachtelung
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
