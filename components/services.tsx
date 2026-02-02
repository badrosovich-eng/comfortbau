const services = [
  {
    id: "01",
    title: "Trockenbau",
    description: "Professionelle Verarbeitung von Gipskarton – von Trennwänden über abgehängte Decken bis hin zu individuellen Designlösungen.",
    blueprint: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        {/* Wall Section Blueprint */}
        <rect x="10" y="10" width="100" height="100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border"/>
        <rect x="20" y="20" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="1" className="text-muted-foreground"/>
        
        {/* Studs */}
        <line x1="20" y1="20" x2="20" y2="100" stroke="currentColor" strokeWidth="2" className="text-foreground"/>
        <line x1="50" y1="20" x2="50" y2="100" stroke="currentColor" strokeWidth="2" className="text-foreground"/>
        <line x1="80" y1="20" x2="80" y2="100" stroke="currentColor" strokeWidth="2" className="text-foreground"/>
        <line x1="100" y1="20" x2="100" y2="100" stroke="currentColor" strokeWidth="2" className="text-foreground"/>
        
        {/* Plates */}
        <line x1="20" y1="20" x2="100" y2="20" stroke="currentColor" strokeWidth="2" className="text-foreground"/>
        <line x1="20" y1="100" x2="100" y2="100" stroke="currentColor" strokeWidth="2" className="text-foreground"/>
        
        {/* Accent */}
        <circle cx="60" cy="60" r="8" fill="none" stroke="#a67d52" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    id: "02",
    title: "Ständerwerk",
    description: "Präzise Metallständerkonstruktionen als solide Basis für alle Trockenbauarbeiten.",
    blueprint: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        {/* Frame Blueprint */}
        <rect x="10" y="10" width="100" height="100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border"/>
        
        {/* C-Studs */}
        <path d="M 25 25 L 25 95 M 20 25 L 30 25 M 20 95 L 30 95" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground"/>
        <path d="M 60 25 L 60 95 M 55 25 L 65 25 M 55 95 L 65 95" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground"/>
        <path d="M 95 25 L 95 95 M 90 25 L 100 25 M 90 95 L 100 95" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground"/>
        
        {/* U-Track */}
        <path d="M 15 20 L 105 20 L 105 30 L 15 30 Z" fill="none" stroke="currentColor" strokeWidth="1" className="text-muted-foreground"/>
        <path d="M 15 90 L 105 90 L 105 100 L 15 100 Z" fill="none" stroke="currentColor" strokeWidth="1" className="text-muted-foreground"/>
        
        {/* Dimension */}
        <line x1="25" y1="110" x2="95" y2="110" stroke="#a67d52" strokeWidth="1"/>
        <line x1="25" y1="107" x2="25" y2="113" stroke="#a67d52" strokeWidth="1"/>
        <line x1="95" y1="107" x2="95" y2="113" stroke="#a67d52" strokeWidth="1"/>
      </svg>
    ),
  },
  {
    id: "03",
    title: "Schallschutz",
    description: "Optimale Schalldämmung durch spezielle Dämmmaterialien und fachgerechte Verarbeitung.",
    blueprint: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        {/* Soundproofing Blueprint */}
        <rect x="10" y="10" width="100" height="100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border"/>
        
        {/* Wall Layers */}
        <rect x="20" y="20" width="15" height="80" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground"/>
        <rect x="35" y="20" width="50" height="80" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2" className="text-muted-foreground"/>
        <rect x="85" y="20" width="15" height="80" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground"/>
        
        {/* Insulation Pattern */}
        <path d="M 40 25 Q 50 35 40 45 Q 50 55 40 65 Q 50 75 40 85 Q 50 95 40 95" fill="none" stroke="#a67d52" strokeWidth="1"/>
        <path d="M 55 25 Q 65 35 55 45 Q 65 55 55 65 Q 65 75 55 85 Q 65 95 55 95" fill="none" stroke="#a67d52" strokeWidth="1"/>
        <path d="M 70 25 Q 80 35 70 45 Q 80 55 70 65 Q 80 75 70 85 Q 80 95 70 95" fill="none" stroke="#a67d52" strokeWidth="1"/>
        
        {/* Sound Waves */}
        <path d="M 105 50 Q 112 60 105 70" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-muted-foreground"/>
        <path d="M 108 45 Q 118 60 108 75" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-muted-foreground"/>
      </svg>
    ),
  },
]

export function Services() {
  return (
    <section className="border-b border-border">
      {/* Section Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-border">
        <div className="col-span-2 md:col-span-1 p-6 border-r border-border">
          <span className="font-mono text-xs text-[#a67d52] uppercase tracking-widest">
            Leistungen
          </span>
        </div>
        <div className="col-span-2 md:col-span-3 p-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
            Unsere Expertise
          </h2>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-3">
        {services.map((service, index) => (
          <div 
            key={service.id}
            className={`p-8 md:p-10 lg:p-12 border-b md:border-b-0 ${index < 2 ? 'border-r' : ''} border-border group hover:bg-secondary/30 transition-colors`}
          >
            {/* Blueprint Illustration */}
            <div className="w-24 h-24 mb-8">
              {service.blueprint}
            </div>
            
            {/* Number */}
            <span className="font-mono text-xs text-muted-foreground">
              {service.id}
            </span>
            
            {/* Title */}
            <h3 className="mt-3 text-xl font-semibold text-foreground group-hover:text-[#42210b] transition-colors">
              {service.title}
            </h3>
            
            {/* Description */}
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
