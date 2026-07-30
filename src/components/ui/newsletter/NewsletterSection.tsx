'use client';
import { useState } from 'react';
import ContenidoDynamico from '../admin/contenido/DynamicContent';

interface Props {
  newsletter: {
    id: string;
    title: string;
    description: string;
    buttonText: string;
    createdAt: Date;
    updatedAt: Date;
  } | null | undefined;
  textColor: string;
  siteColor: string | null | undefined;
}

export default function NewsletterSection({ newsletter, textColor, siteColor }: Props) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const { title = '', description = '', buttonText = '' } = newsletter || {};

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      });

      if (response.ok) {
        setMessage('¡Gracias por suscribirte! Pronto recibirás nuestras reflexiones.');
        setEmail('');
        setName('');
      } else {
        setMessage('Hubo un error. Por favor, intenta de nuevo.');
      }
    } catch (error) {
      setMessage('Error al procesar tu solicitud.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="newsletter" className="relative py-20 md:py-28 bg-gradient-to-r from-slate-900 to-slate-800">
      <div className="container relative">
        <div className="max-w-2xl mx-auto text-center">
          <h2 
            className="text-4xl md:text-5xl font-light mb-6 leading-relaxed text-white"
          >
            {title || 'Tu momento de gratitud empieza hoy'}
          </h2>
          
          <div className="text-lg opacity-90 text-slate-200 mb-10">
            <ContenidoDynamico 
              text={description || 'Sumate a nuestra comunidad y recibí reflexiones semanales de agradecimiento directamente en tu correo.'} 
              colorText="#e2e8f0"
            />
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              <input
                type="text"
                placeholder="Tu nombre (opcional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/50 transition-colors"
              />
              <input
                type="email"
                placeholder="Tu correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/50 transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: siteColor || '#d4af37' }}
              >
                {loading ? 'Enviando...' : (buttonText || 'Quiero sumarme')}
              </button>
            </div>

            {/* Mensaje de respuesta */}
            {message && (
              <p className={`text-sm ${message.includes('Gracias') ? 'text-green-300' : 'text-red-300'}`}>
                {message}
              </p>
            )}
          </form>

          <p className="text-xs text-slate-400 mt-6">
            Respetamos tu privacidad. Puedes desuscribirte en cualquier momento.
          </p>
        </div>
      </div>
    </section>
  );
}
