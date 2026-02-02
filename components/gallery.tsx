"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const galleryItems = [
  { 
    id: 1, 
    title: "Dachgeschoss Spachtelarbeiten",
    image: "/images/img-20260201-183051-983.jpeg"
  },
  { 
    id: 2, 
    title: "Brandschutzplatten Montage",
    image: "/images/img-20260201-183155-653.jpeg"
  },
  { 
    id: 3, 
    title: "Fertiggestellter Dachausbau",
    image: "/images/img-20260201-183121-933.jpeg"
  },
  { 
    id: 4, 
    title: "Trockenbau mit Spots",
    image: "/images/img-20260201-183059-018.jpeg"
  },
  { 
    id: 5, 
    title: "Rohbau Dachgeschoss",
    image: "/images/img-20260201-183109-591.jpeg"
  },
  { 
    id: 6, 
    title: "Wandfläche Fertigstellung",
    image: "/images/img-20260201-183200-189.jpeg"
  },
  { 
    id: 7, 
    title: "Dämmung und Ständerwerk",
    image: "/images/img-20260201-183149-716.jpeg"
  },
  { 
    id: 8, 
    title: "Dampfsperre und Unterkonstruktion",
    image: "/images/img-20260201-183116-243.jpeg"
  },
]

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)
  const goNext = () =>
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % galleryItems.length : null
    )
  const goPrev = () =>
    setSelectedIndex((prev) =>
      prev !== null
        ? (prev - 1 + galleryItems.length) % galleryItems.length
        : null
    )

  return (
    <section id="galerie" className="border-b border-border">
      {/* Section Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-border">
        <div className="col-span-2 md:col-span-1 p-6 border-r border-border">
          <span className="font-mono text-xs text-[#a67d52] uppercase tracking-widest">
            02
          </span>
        </div>
        <div className="col-span-2 md:col-span-3 p-6 flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
            Unsere Projekte
          </h2>
          <span className="hidden md:block font-mono text-xs text-muted-foreground">
            {galleryItems.length} Projekte
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="p-8 md:p-12 border-b border-border">
        <p className="text-lg text-muted-foreground max-w-2xl">
          Unsere Arbeit spricht für sich. Einblicke in erfolgreich abgeschlossene Projekte.
        </p>
      </div>

      {/* Gallery Grid with visible borders */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {galleryItems.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openLightbox(index)}
            className="group aspect-square relative cursor-pointer border-r border-b border-border overflow-hidden"
          >
            {/* Image */}
            <Image
              src={item.image || "/placeholder.svg"}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-[#42210b]/0 group-hover:bg-[#42210b]/60 transition-colors duration-300" />
            
            {/* Number */}
            <div className="absolute top-4 left-4 font-mono text-4xl font-light text-white/0 group-hover:text-white/80 transition-colors duration-300">
              {String(item.id).padStart(2, "0")}
            </div>
            
            {/* Title */}
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <span className="font-mono text-xs text-white uppercase tracking-wider">
                {item.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center">
          {/* Close Button */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-0 right-0 h-16 px-6 flex items-center border-l border-b border-border hover:bg-secondary transition-colors"
            aria-label="Schließen"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>

          {/* Navigation */}
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 h-16 px-6 flex items-center border-r border-t border-b border-border hover:bg-secondary transition-colors"
            aria-label="Vorheriges Bild"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>

          <button
            type="button"
            onClick={goNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 h-16 px-6 flex items-center border-l border-t border-b border-border hover:bg-secondary transition-colors"
            aria-label="Nächstes Bild"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          {/* Content */}
          <div className="max-w-5xl w-full mx-6 aspect-[4/3] relative border border-border overflow-hidden">
            <Image
              src={galleryItems[selectedIndex].image || "/placeholder.svg"}
              alt={galleryItems[selectedIndex].title}
              fill
              className="object-contain bg-black"
              sizes="100vw"
              priority
            />
          </div>

          {/* Counter and Title */}
          <div className="absolute bottom-0 left-0 right-0 h-16 border-t border-border flex items-center justify-center gap-6">
            <span className="font-mono text-sm text-muted-foreground">
              {selectedIndex + 1} / {galleryItems.length}
            </span>
            <span className="font-mono text-sm text-foreground uppercase tracking-wider">
              {galleryItems[selectedIndex].title}
            </span>
          </div>
        </div>
      )}
    </section>
  )
}
