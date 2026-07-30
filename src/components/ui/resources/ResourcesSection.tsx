'use client';
import ContenidoDynamico from '../admin/contenido/DynamicContent';
import { CustomImage } from '@/components/image/CustomImage';

interface Resource {
  id: string;
  title: string;
  content: string;
  category?: string | null;
  imageUrl?: string | null;
  featured: boolean;
}

interface Props {
  resources: Resource[];
  textColor: string;
  siteColor: string | null | undefined;
}

export default function ResourcesSection({ resources, textColor, siteColor }: Props) {
  // Mostrar recursos destacados primero
  const sortedResources = [...resources].sort((a, b) => {
    if (a.featured === b.featured) return 0;
    return a.featured ? -1 : 1;
  });

  const displayedResources = sortedResources.slice(0, 6);

  if (displayedResources.length === 0) {
    return null;
  }

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-white to-slate-50">
      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-light mb-6 leading-relaxed"
            style={{ color: textColor === '#ffffff' ? '#1a1a1a' : textColor }}
          >
            Momentos para tu alma
          </h2>
          
          <p className="text-lg opacity-75 text-slate-600">
            Reflexiones, oraciones y frases de agradecimiento para acompañar tu día
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedResources.map((resource) => (
            <div
              key={resource.id}
              className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-slate-300 flex flex-col"
            >
              {/* Imagen */}
              {resource.imageUrl && (
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <CustomImage
                    src={resource.imageUrl}
                    alt={resource.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {resource.featured && (
                    <div 
                      className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: siteColor || '#d4af37' }}
                    >
                      Destacado
                    </div>
                  )}
                </div>
              )}

              {/* Contenido */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Categoría */}
                {resource.category && (
                  <span 
                    className="text-xs font-semibold uppercase tracking-wider mb-3 opacity-70"
                    style={{ color: siteColor || '#d4af37' }}
                  >
                    {resource.category}
                  </span>
                )}

                {/* Título */}
                <h3 
                  className="text-xl font-semibold mb-4 leading-tight"
                  style={{ color: textColor === '#ffffff' ? '#1a1a1a' : textColor }}
                >
                  {resource.title}
                </h3>

                {/* Contenido */}
                <div className="text-slate-600 text-sm leading-relaxed flex-grow">
                  <ContenidoDynamico 
                    text={resource.content} 
                    colorText="#4b5563"
                  />
                </div>

                {/* Línea decorativa */}
                <div 
                  className="mt-6 pt-6 border-t border-slate-200"
                  style={{ borderColor: `${siteColor || '#d4af37'}20` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
