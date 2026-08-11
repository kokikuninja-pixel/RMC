'use client';
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { Button } from '@/components/ui/button'

const testimonials = [
  {
    id: 1,
    name: 'MNZ YT',
    role: 'Pelanggan Google',
    avatar: 'https://picsum.photos/seed/rmc1/48/48',
    content:
      'Motornya terawat, mesin halus, dan tidak ada kendala dipakai jalan jauh. Cocok banget buat yang butuh unit andal di Cengkareng.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Ratna Sukmaya',
    role: 'Local Guide',
    avatar: 'https://picsum.photos/seed/rmc2/48/48',
    content:
      'Rental motor yang amanah, pelayanan oke dan on-time. Motornya juga terawat. Recommended untuk area Bandara Soetta.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Yogi Tabur',
    role: 'Pelanggan Google',
    avatar: 'https://picsum.photos/seed/rmc3/48/48',
    content:
      'Proses cepat, kendaraan aman. Salam dari Makassar — adminnya responsif dan unit siap pakai.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Budi Santoso',
    role: 'Wisatawan',
    avatar: 'https://picsum.photos/seed/rmc4/48/48',
    content:
      'Antar jemputnya tepat waktu. Sempat ada kendala unit, langsung diganti tanpa biaya tambahan. Pelayanan RMC memuaskan.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Citra Lestari',
    role: 'Mahasiswi',
    avatar: 'https://picsum.photos/seed/rmc5/48/48',
    content:
      'Syaratnya mudah dan bisa balikkan motor sampai malam. Harga masuk akal untuk kebutuhan beberapa hari di Cengkareng.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[currentIndex]

  return (
    <section
      id="testimoni"
      ref={sectionRef}
      className="relative w-full py-16 md:py-24 bg-muted/40 overflow-hidden"
    >
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2
            className={`font-display font-bold text-4xl lg:text-5xl text-foreground mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Apa Kata <span className="text-primary">Pelanggan RMC</span>
          </h2>
          <p
            className={`text-lg text-muted-foreground transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Ulasan nyata dari penyewa yang memakai layanan RMC di Cengkareng & sekitar Bandara Soetta.
          </p>
        </div>

        <div
          className={`relative max-w-4xl mx-auto transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card border relative">
            <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/20" />
            <div className="flex gap-1 mb-6">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-8 font-medium">
              &ldquo;{current.content}&rdquo;
            </p>
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-12 h-12 rounded-full object-cover"
                  width={48}
                  height={48}
                />
                <div>
                  <p className="font-semibold text-foreground">{current.name}</p>
                  <p className="text-sm text-muted-foreground">{current.role}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={prev} aria-label="Sebelumnya">
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" onClick={next} aria-label="Berikutnya">
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-8 mt-10 text-center">
            <div>
              <p className="font-display font-bold text-3xl text-foreground">4.9</p>
              <p className="text-sm text-muted-foreground">Peringkat Rata-rata</p>
            </div>
            <div>
              <p className="font-display font-bold text-3xl text-foreground">22+</p>
              <p className="text-sm text-muted-foreground">Ulasan Google</p>
            </div>
            <div>
              <p className="font-display font-bold text-3xl text-foreground">05–21</p>
              <p className="text-sm text-muted-foreground">Jam Operasional</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
