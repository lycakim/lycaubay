import { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { GalleryImage } from '../../types/portfolio'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import FadeIn from '../ui/FadeIn'

interface GalleryProps {
  images: GalleryImage[]
}

function Lightbox({
  images,
  index,
  onClose,
}: {
  images: GalleryImage[]
  index: number
  onClose: () => void
}) {
  const [current, setCurrent] = useState(index)

  const prev = () => setCurrent(c => (c - 1 + images.length) % images.length)
  const next = () => setCurrent(c => (c + 1) % images.length)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center animate-fade-in"
      onClick={onClose}
    >
      {/* Close */}
      <button
        className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        onClick={onClose}
      >
        <X size={18} />
      </button>

      {/* Prev */}
      {images.length > 1 && (
        <button
          className="absolute left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          onClick={e => { e.stopPropagation(); prev() }}
        >
          <ChevronLeft size={22} />
        </button>
      )}

      {/* Image */}
      <div
        className="max-w-4xl w-full mx-16 animate-scale-in"
        onClick={e => e.stopPropagation()}
      >
        <img
          src={images[current].url}
          alt={images[current].alt}
          className="w-full max-h-[80vh] object-contain rounded-xl"
        />
        <p className="text-center text-white/70 text-sm mt-3">{images[current].alt}</p>
        <p className="text-center text-white/40 text-xs mt-1">{current + 1} / {images.length}</p>
      </div>

      {/* Next */}
      {images.length > 1 && (
        <button
          className="absolute right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          onClick={e => { e.stopPropagation(); next() }}
        >
          <ChevronRight size={22} />
        </button>
      )}
    </div>
  )
}

export default function Gallery({ images }: GalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <>
      <FadeIn delay={80}>
        <Card className="p-6">
          <SectionTitle title="Gallery" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {images.map((img, i) => (
              <FadeIn key={i} direction="scale" delay={i * 50}>
                <button
                  type="button"
                  className="aspect-video w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 relative group cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`Open photo: ${img.alt}`}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2.5">
                    <p className="text-white text-[11px] font-medium leading-tight translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                      {img.alt}
                    </p>
                  </div>
                </button>
              </FadeIn>
            ))}
          </div>
        </Card>
      </FadeIn>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  )
}
