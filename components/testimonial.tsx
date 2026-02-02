export function Testimonial() {
  return (
    <section className="border-b border-border">
      {/* Section Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-border">
        <div className="col-span-2 md:col-span-1 p-6 border-r border-border">
          <span className="font-mono text-xs text-[#a67d52] uppercase tracking-widest">
            03
          </span>
        </div>
        <div className="col-span-2 md:col-span-3 p-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
            Kundenstimme
          </h2>
        </div>
      </div>

      {/* Quote Content */}
      <div className="grid lg:grid-cols-3">
        {/* Quote Mark */}
        <div className="p-8 md:p-12 lg:p-16 border-r border-border flex items-start">
          <span className="font-mono text-[120px] md:text-[160px] leading-none text-[#a67d52]/30">
            "
          </span>
        </div>

        {/* Quote Text */}
        <div className="lg:col-span-2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-medium text-foreground leading-snug tracking-tight">
            Das Projekt war nicht einfach und musste schnell umgesetzt werden. Am
            Ende war alles top gemacht. Es war wirklich eine Freude, mit euch zu
            arbeiten!
          </blockquote>
          
          <div className="mt-12 pt-8 border-t border-border">
            <div className="font-mono text-sm font-medium text-foreground uppercase tracking-wider">
              Thomas Weber
            </div>
            <div className="mt-2 font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Zufriedener Kunde
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
