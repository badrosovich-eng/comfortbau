import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="border-b border-border bg-[#42210b]">
      <div className="grid lg:grid-cols-2">
        {/* Left - Blueprint Visual */}
        <div className="p-8 md:p-12 lg:p-16 border-r border-[#5a3015] flex items-center justify-center min-h-[400px]">
          <svg viewBox="0 0 200 200" className="w-full max-w-[250px] h-auto">
            {/* Construction Blueprint */}
            <rect x="10" y="10" width="180" height="180" fill="none" stroke="#404040" strokeWidth="0.5"/>
            <rect x="30" y="30" width="140" height="140" fill="none" stroke="#525252" strokeWidth="1"/>
            
            {/* Cross pattern */}
            <line x1="100" y1="30" x2="100" y2="170" stroke="#a67d52" strokeWidth="1"/>
            <line x1="30" y1="100" x2="170" y2="100" stroke="#a67d52" strokeWidth="1"/>
            
            {/* Corner markers */}
            <path d="M 30 50 L 30 30 L 50 30" fill="none" stroke="#737373" strokeWidth="1"/>
            <path d="M 150 30 L 170 30 L 170 50" fill="none" stroke="#737373" strokeWidth="1"/>
            <path d="M 170 150 L 170 170 L 150 170" fill="none" stroke="#737373" strokeWidth="1"/>
            <path d="M 50 170 L 30 170 L 30 150" fill="none" stroke="#737373" strokeWidth="1"/>
            
            {/* Center circle */}
            <circle cx="100" cy="100" r="25" fill="none" stroke="#a67d52" strokeWidth="1.5"/>
            <circle cx="100" cy="100" r="3" fill="#a67d52"/>
            
            <text x="100" y="195" textAnchor="middle" className="font-mono text-[8px] fill-[#737373] uppercase">Ihr Projekt</text>
          </svg>
        </div>

        {/* Right - Content */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
          <span className="font-mono text-xs text-[#a67d52] uppercase tracking-widest">
            Bereit?
          </span>
          <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
            Projekt besprechen?
          </h2>
          <p className="mt-6 text-lg text-[#a3a3a3] max-w-md">
            Kontaktieren Sie uns für eine unverbindliche Beratung. Wir freuen
            uns auf Ihr Projekt.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="h-14 px-8 text-sm font-medium bg-[#a67d52] text-white hover:bg-[#a67d52]/90"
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
              className="h-14 px-8 text-sm font-medium border-[#a67d52] text-white hover:bg-[#5a3015] bg-transparent"
            >
              <Link href="#kontakt">
                Kontaktieren
                <ArrowRight className="w-4 h-4 ml-3" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
