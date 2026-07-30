'use client';
import ContenidoDynamico from '../admin/contenido/DynamicContent';

interface Props {
  welcome: {
    id: string;
    title: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
  } | null | undefined;
  textColor: string;
}

export default function Welcome({ welcome, textColor }: Props) {
  const { title = '', description = '' } = welcome || {};

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 
            className="text-4xl md:text-5xl font-light mb-8 leading-relaxed"
            style={{ color: textColor === '#ffffff' ? '#1a1a1a' : textColor }}
          >
            {title || 'Un lugar para agradecer, sin distinciones'}
          </h2>
          
          <div className="text-lg md:text-xl leading-relaxed opacity-80 max-w-2xl mx-auto">
            <ContenidoDynamico 
              text={description || 'Creemos que la gratitud es un idioma universal. No importa tu camino espiritual: aquí te invitamos a detenerte, respirar y reconocer todo lo bueno que la vida y Dios nos regalan cada día.'} 
              colorText={textColor === '#ffffff' ? '#4b5563' : '#4b5563'}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
