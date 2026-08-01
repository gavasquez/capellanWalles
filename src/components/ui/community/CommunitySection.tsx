'use client';
import { useState } from 'react';
import Swal from 'sweetalert2';
import ContenidoDynamico from '../admin/contenido/DynamicContent';

interface Props {
  textColor: string;
  siteColor: string | null | undefined;
  siteId?: string;
}

export default function CommunitySection({ textColor, siteColor, siteId }: Props) {
  const [loading, setLoading] = useState(false);

  const handleParticipate = async () => {
    const { value: formValues } = await Swal.fire({
      title: 'Compartí tu reflexión de gratitud',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-bottom: 8px; font-weight: 600; font-size: 14px;">Tu reflexión *</label>
          <textarea id="quote" placeholder="Escribe tu frase o reflexión de agradecimiento..." style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; font-family: inherit; resize: vertical; min-height: 100px;" required></textarea>
          
          <label style="display: block; margin-top: 16px; margin-bottom: 8px; font-weight: 600; font-size: 14px;">Tu nombre (opcional)</label>
          <input id="author" type="text" placeholder="¿Cómo te llamas?" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; font-family: inherit; box-sizing: border-box;" />
        </div>
      `,
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Enviar reflexión',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: siteColor || '#d4af37',
      didRender: () => {
        const confirmBtn = document.querySelector('.swal2-confirm') as HTMLElement;
        if (confirmBtn) {
          confirmBtn.style.color = textColor || '#ffffff';
        }
      },
      preConfirm: () => {
        const quote = (document.getElementById('quote') as HTMLTextAreaElement)?.value;
        const author = (document.getElementById('author') as HTMLInputElement)?.value;

        if (!quote || quote.trim() === '') {
          Swal.showValidationMessage('Por favor, escribe tu reflexión');
          return false;
        }

        return { quote: quote.trim(), author: author.trim() || undefined };
      },
    });

    if (formValues) {
      setLoading(true);
      try {
        const response = await fetch('/api/testimonies/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            quote: formValues.quote,
            author: formValues.author,
            siteId: siteId,
          }),
        });

        if (response.ok) {
          Swal.fire({
            title: '¡Gracias!',
            text: 'Tu reflexión ha sido recibida. Será revisada y publicada pronto.',
            icon: 'success',
            confirmButtonColor: siteColor || '#d4af37',
            didRender: () => {
              const confirmBtn = document.querySelector('.swal2-confirm') as HTMLElement;
              if (confirmBtn) {
                confirmBtn.style.color = textColor || '#ffffff';
              }
            },
          });
        } else {
          Swal.fire({
            title: 'Error',
            text: 'Hubo un problema al enviar tu reflexión. Intenta de nuevo.',
            icon: 'error',
            confirmButtonColor: siteColor || '#d4af37',
            didRender: () => {
              const confirmBtn = document.querySelector('.swal2-confirm') as HTMLElement;
              if (confirmBtn) {
                confirmBtn.style.color = textColor || '#ffffff';
              }
            },
          });
        }
      } catch (error) {
        Swal.fire({
          title: 'Error',
          text: 'Error al procesar tu solicitud.',
          icon: 'error',
          confirmButtonColor: siteColor || '#d4af37',
          didRender: () => {
            const confirmBtn = document.querySelector('.swal2-confirm') as HTMLElement;
            if (confirmBtn) {
              confirmBtn.style.color = textColor || '#ffffff';
            }
          },
        });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <section className="relative py-20 md:py-28 bg-white">
      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 
            className="text-4xl md:text-5xl font-light mb-8 leading-relaxed"
            style={{ color: textColor === '#ffffff' ? '#1a1a1a' : textColor }}
          >
            Sumate a este camino de gratitud
          </h2>
          
          <div className="text-lg md:text-xl leading-relaxed opacity-80 max-w-2xl mx-auto mb-12">
            <p className="text-slate-600">
              Este espacio crece con cada persona que decide detenerse a agradecer. Sumate, compartí tu reflexión y sé parte de esta comunidad que celebra la vida y lo Divino.
            </p>
          </div>

          {/* Botón CTA */}
          <button
            onClick={handleParticipate}
            disabled={loading}
            className="inline-block px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ 
              backgroundColor: siteColor || '#d4af37',
              color: textColor || '#ffffff'
            }}
          >
            {loading ? 'Enviando...' : 'Quiero participar'}
          </button>
        </div>
      </div>
    </section>
  );
}
