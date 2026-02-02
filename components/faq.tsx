"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "Wie läuft der gesamte Projektablauf bei Ihnen ab?",
    answer:
      "Von der ersten Idee bis zum letzten Schliff – wir begleiten Sie durch jeden Schritt Ihres Innenausbauprojekts. Nach einem ersten Beratungsgespräch erstellen wir ein detailliertes Angebot und beginnen nach Ihrer Freigabe mit der professionellen Umsetzung.",
  },
  {
    question: "Bieten Sie individuelle Lösungen an, die zu meinem Raum passen?",
    answer:
      "Auf dieser Basis planen wir individuelle Lösungen, die optimal zu Ihrem Raum und Stil passen. Jedes Projekt ist einzigartig, und wir passen unsere Arbeit Ihren spezifischen Anforderungen an.",
  },
  {
    question: "Wird die Qualität nach Abschluss kontrolliert?",
    answer:
      "Am Ende prüfen wir alles gründlich, damit das Ergebnis nicht nur gut aussieht, sondern auch lange hält. Qualitätskontrolle ist ein fester Bestandteil unserer Arbeitsweise.",
  },
  {
    question: "Wie läuft das erste Beratungsgespräch ab?",
    answer:
      "In einem persönlichen Beratungsgespräch lernen wir Ihre Vorstellungen und Anforderungen genau kennen. Wir besprechen Ihre Wünsche, nehmen Maß und erstellen auf dieser Basis ein individuelles Konzept.",
  },
  {
    question: "Wer führt die Arbeiten aus und wie professionell ist das?",
    answer:
      "Unsere erfahrenen Handwerker setzen jedes Detail professionell und termingerecht um – mit höchstem Anspruch an Qualität, Sauberkeit und Effizienz. Alle Arbeiten werden von geschultem Fachpersonal durchgeführt.",
  },
  {
    question: "Kann ich sicher sein, dass meine Idee wirklich umgesetzt wird?",
    answer:
      "So wird Ihre Vision Schritt für Schritt zur Realität. Wir halten Sie während des gesamten Projekts auf dem Laufenden und stellen sicher, dass das Endergebnis Ihren Erwartungen entspricht.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="border-b border-border">
      {/* Section Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-border">
        <div className="col-span-2 md:col-span-1 p-6 border-r border-border">
          <span className="font-mono text-xs text-[#a67d52] uppercase tracking-widest">
            04
          </span>
        </div>
        <div className="col-span-2 md:col-span-3 p-6 flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
            Häufig gestellte Fragen
          </h2>
          <span className="hidden md:block font-mono text-xs text-muted-foreground">
            {faqs.length} Fragen
          </span>
        </div>
      </div>

      {/* FAQ Items */}
      <div className="grid lg:grid-cols-2">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={cn(
              "border-b border-r border-border",
              index % 2 === 1 && "lg:border-r-0"
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full p-6 md:p-8 flex items-start justify-between gap-6 text-left hover:bg-secondary/50 transition-colors"
            >
              <div className="flex gap-4">
                <span className="font-mono text-xs text-muted-foreground mt-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base font-medium text-foreground leading-snug">
                  {faq.question}
                </span>
              </div>
              <div className="shrink-0 w-8 h-8 border border-border flex items-center justify-center">
                {openIndex === index ? (
                  <Minus className="w-4 h-4 text-[#42210b]" />
                ) : (
                  <Plus className="w-4 h-4 text-muted-foreground" />
                )}
              </div>
            </button>
            <div
              className={cn(
                "overflow-hidden transition-all duration-200",
                openIndex === index ? "max-h-96" : "max-h-0"
              )}
            >
              <div className="px-6 md:px-8 pb-6 md:pb-8 pl-16 md:pl-20">
                <p className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
