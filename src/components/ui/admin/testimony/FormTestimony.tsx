'use client';
import { approveTestimony, createTestimony, deleteTestimony } from '@/actions/auth/testimony/update-testimony';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import { Spinner } from '../spinner/Spinner';

export interface FormInputs {
  quote: string;
  author: string;
}

interface Testimony {
  id: string;
  quote: string;
  author?: string | null;
  approved: boolean;
}

interface Props {
  testimonies: Testimony[];
  siteId: string;
}

export const FormTestimony = ({ testimonies, siteId }: Props) => {
  const [loaded, setLoaded] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormInputs>();

  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const onSubmit = async (data: FormInputs) => {
    setLoading(true);
    setMessage('');

    try {
      const result = await createTestimony({
        quote: data.quote,
        author: data.author,
        siteId,
      });

      if (result.success) {
        reset();
        Swal.fire('Éxito', 'Testimonio creado y aprobado', 'success');
        window.location.reload();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await approveTestimony(id);
      Swal.fire('Éxito', 'Testimonio aprobado', 'success');
      window.location.reload();
    } catch (error) {
      Swal.fire('Error', 'Error al aprobar', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    const confirm = await Swal.fire({
      title: '¿Eliminar testimonio?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      background: '#ffffff',
      color: '#1f2937',
    });

    if (confirm.isConfirmed) {
      try {
        await deleteTestimony(id);
        Swal.fire('Éxito', 'Testimonio eliminado', 'success');
        window.location.reload();
      } catch (error) {
        Swal.fire('Error', 'Error al eliminar', 'error');
      }
    }
  };

  useEffect(() => {
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <Spinner />;
  }

  return (
    <div className="w-full space-y-8 px-10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-base/7 font-semibold text-gray-900">
          Gestionar Testimonios
        </h2>
        <p className="mt-1 text-sm/6 text-gray-600">
          Aca puedes crear y gestionar testimonios de gratitud.
        </p>

        {message && <p className="mt-1 text-sm/6 text-indigo-500">{message}</p>}

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
          <div className="sm:col-span-3">
            <label
              htmlFor="author"
              className="block text-sm/6 font-medium text-gray-900"
            >
              Autor (opcional)
            </label>
            <div className="mt-2">
              <input
                type="text"
                id="author"
                placeholder="Nombre de quien comparte"
                {...register('author')}
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
              />
            </div>
          </div>

          <div className="sm:col-span-6">
            <label
              htmlFor="quote"
              className="block text-sm/6 font-medium text-gray-900"
            >
              Reflexión / Cita
            </label>
            <div className="mt-2">
              <textarea
                id="quote"
                placeholder="Escribe la reflexión de agradecimiento..."
                {...register('quote', { required: true })}
                rows={4}
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
              />
            </div>
          </div>

          <div className="sm:col-span-6 text-end">
            <button className="bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-600 hover:text-white transition-all disabled:bg-slate-900 disabled:text-slate-400">
              {loading ? 'Creando...' : 'Crear testimonio'}
            </button>
          </div>
        </div>
      </form>

      {/* Lista de testimonios */}
      <div className="border-t pt-8">
        <h3 className="text-xl font-bold mb-6">Testimonios ({testimonies.length})</h3>

        <div className="space-y-4">
          {testimonies.map((testimony) => (
            <div
              key={testimony.id}
              className={`border p-4 rounded-lg ${
                testimony.approved
                  ? 'bg-green-50 border-green-200'
                  : 'bg-yellow-50 border-yellow-200'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded ${
                    testimony.approved
                      ? 'bg-green-200 text-green-800'
                      : 'bg-yellow-200 text-yellow-800'
                  }`}
                >
                  {testimony.approved ? 'Aprobado' : 'Pendiente'}
                </span>
              </div>

              <p className="italic text-gray-700 mb-2">"{testimony.quote}"</p>

              {testimony.author && (
                <p className="text-sm font-semibold text-gray-600 mb-3">
                  — {testimony.author}
                </p>
              )}

              <div className="flex gap-2">
                {!testimony.approved && (
                  <button
                    onClick={() => handleApprove(testimony.id)}
                    className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
                  >
                    Aprobar
                  </button>
                )}
                <button
                  onClick={() => handleDelete(testimony.id)}
                  className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
