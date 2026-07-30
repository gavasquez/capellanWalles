'use client';
import { useState, useEffect } from 'react';

interface Testimony {
  id: string;
  quote: string;
  author?: string | null;
  approved: boolean;
}

interface Props {
  testimonies: Testimony[];
  textColor: string;
  siteColor: string | null | undefined;
}

export default function TestimonySection({ testimonies, textColor, siteColor }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const approvedTestimonies = testimonies.filter(t => t.approved);

  useEffect(() => {
    if (!autoPlay || approvedTestimonies.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % approvedTestimonies.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [autoPlay, approvedTestimonies.length]);

  if (approvedTestimonies.length === 0) {
    return null;
  }

  const current = approvedTestimonies[currentIndex];

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="container relative">
        <div className="text-center mb-12">
          <h2 
            className="text-4xl md:text-5xl font-light mb-4 leading-relaxed"
            style={{ color: textColor === '#ffffff' ? '#1a1a1a' : textColor }}
          >
            Voces de gratitud
          </h2>
          <p className="text-lg opacity-75 text-slate-600">
            Reflexiones de nuestra comunidad
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Carrusel de testimonios */}
          <div 
            className="relative bg-white rounded-lg shadow-lg p-12 md:p-16 text-center border-t-4"
            style={{ borderColor: siteColor || '#d4af37' }}
            onMouseEnter={() => setAutoPlay(false)}
            onMouseLeave={() => setAutoPlay(true)}
          >
            {/* Comillas decorativas */}
            <div 
              className="text-6xl opacity-20 mb-4"
              style={{ color: siteColor || '#d4af37' }}
            >
              "
            </div>

            {/* Texto del testimonio */}
            <p className="text-xl md:text-2xl leading-relaxed mb-8 text-slate-700 italic">
              {current.quote}
            </p>

            {/* Autor */}
            {current.author && (
              <p 
                className="text-lg font-semibold"
                style={{ color: textColor === '#ffffff' ? '#1a1a1a' : textColor }}
              >
                — {current.author}
              </p>
            )}

            {/* Indicadores de página */}
            {approvedTestimonies.length > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {approvedTestimonies.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentIndex(index);
                      setAutoPlay(false);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'w-8' : 'w-2'
                    }`}
                    style={{
                      backgroundColor: index === currentIndex 
                        ? (siteColor || '#d4af37') 
                        : '#d1d5db'
                    }}
                    aria-label={`Ir al testimonio ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
