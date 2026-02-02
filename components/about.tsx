import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"

export function About() {
  return (
    <section id="ueber-uns" className="border-b border-border">
      {/* Section Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-border">
        <div className="col-span-2 md:col-span-1 p-6 border-r border-border">
          <span className="font-mono text-xs text-[#a67d52] uppercase tracking-widest">
            01
          </span>
        </div>
        <div className="col-span-2 md:col-span-3 p-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
            Über uns
          </h2>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-2">
        {/* Left - Text Content */}
        <div className="p-8 md:p-12 lg:p-16 border-r border-border">
          <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-tight">
            Qualität, die man sieht und spürt.
          </h3>
          <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Wir sind ein engagiertes Team mit langjähriger Erfahrung im
              Bereich Innenausbau und Trockenbau. Unser Schwerpunkt liegt auf
              professioneller Verarbeitung von Gipskarton – von Trennwänden
              über abgehängte Decken bis hin zu individuellen Designlösungen.
            </p>
            <p>
              Zuverlässigkeit, Sauberkeit und Präzision stehen bei uns an
              erster Stelle. Ob Renovierung, Neubau oder Umbau – wir setzen
              Ihre Wünsche termingerecht und in höchster Qualität um.
            </p>
          </div>

          <div className="mt-12">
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
          </div>
        </div>

        {/* Right - Stats & Visual */}
        <div className="flex flex-col">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 border-b border-border">
            <div className="p-8 md:p-12 border-r border-border">
              <div className="font-mono text-5xl md:text-6xl font-semibold text-foreground">
                150+
              </div>
              <div className="mt-4 font-mono text-xs text-muted-foreground uppercase tracking-widest">
                Zufriedene Kunden
              </div>
            </div>
            <div className="p-8 md:p-12">
              <div className="font-mono text-5xl md:text-6xl font-semibold text-foreground">
                5000+
              </div>
              <div className="mt-4 font-mono text-xs text-muted-foreground uppercase tracking-widest">
                Stunden Erfahrung
              </div>
            </div>
          </div>

          {/* Blueprint Visual */}
          <div className="flex-1 bg-[#f5f5f5] p-8 md:p-12 flex items-center justify-center min-h-[300px]">
            <svg viewBox="0 0 200 200" className="w-full max-w-[200px] h-auto">
              {/* Framing Blueprint */}
              <rect x="20" y="20" width="160" height="160" fill="none" stroke="#d4d4d4" strokeWidth="0.5"/>
              <rect x="40" y="40" width="120" height="120" fill="none" stroke="#737373" strokeWidth="1"/>
              
              {/* Studs */}
              <line x1="40" y1="40" x2="40" y2="160" stroke="#1a1a1a" strokeWidth="2"/>
              <line x1="80" y1="40" x2="80" y2="160" stroke="#1a1a1a" strokeWidth="2"/>
              <line x1="120" y1="40" x2="120" y2="160" stroke="#1a1a1a" strokeWidth="2"/>
              <line x1="160" y1="40" x2="160" y2="160" stroke="#1a1a1a" strokeWidth="2"/>
              
              {/* Top & Bottom Plates */}
              <line x1="40" y1="40" x2="160" y2="40" stroke="#1a1a1a" strokeWidth="2"/>
              <line x1="40" y1="160" x2="160" y2="160" stroke="#1a1a1a" strokeWidth="2"/>
              
              {/* Accent */}
              <circle cx="100" cy="100" r="15" fill="none" stroke="#a67d52" strokeWidth="1.5"/>
              
              <text x="100" y="185" textAnchor="middle" className="font-mono text-[8px] fill-muted-foreground uppercase">Ständerwerk</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
