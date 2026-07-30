'use client';
import ContenidoDynamico from '../admin/contenido/DynamicContent';

interface GratitudeItem {
  id: string;
  title: string;
  description: string;
  icon?: string | null;
  order: number;
}

interface Props {
  gratitude: {
    id: string;
    title: string;
    description: string;
    items: GratitudeItem[];
    createdAt: Date;
    updatedAt: Date;
  } | null | undefined;
  textColor: string;
  siteColor: string | null | undefined;
}

export default function GratitudeSection({ gratitude, textColor, siteColor }: Props) {
  const { title = '', description = '', items = [] } = gratitude || {};

  const sortedItems = [...items].sort((a, b) => a.order - b.order);

  return (
    <section className="relative py-20 md:py-28 bg-white">
      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-light mb-6 leading-relaxed"
            style={{ color: textColor === '#ffffff' ? '#1a1a1a' : textColor }}
          >
            {title || 'Los regalos que no siempre vemos'}
          </h2>
          
          <div className="text-lg opacity-75">
            <ContenidoDynamico 
              text={description || 'Cada día nos rodean bendiciones que a veces pasamos por alto. Aquí celebramos los regalos más preciosos que Dios nos ofrece.'} 
              colorText="#4b5563"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
          {sortedItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-8 text-center hover:shadow-lg transition-all duration-300 border border-slate-200 hover:border-slate-300"
            >
              {/* Icono */}
              {item.icon && (
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
              )}
              
              {/* Título */}
              <h3 
                className="text-xl font-semibold mb-3"
                style={{ color: textColor === '#ffffff' ? '#1a1a1a' : textColor }}
              >
                {item.title}
              </h3>
              
              {/* Descripción */}
              <p className="text-sm md:text-base leading-relaxed text-slate-600">
                {item.description}
              </p>

              {/* Línea decorativa */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ 
                  background: `linear-gradient(to right, transparent, ${siteColor || '#d4af37'}, transparent)`
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
