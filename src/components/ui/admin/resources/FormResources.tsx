'use client';
import { createResource, deleteResource, toggleFeatured } from '@/actions/auth/resources/update-resources';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import { Spinner } from '../spinner/Spinner';
import EditorTexto from '../editor/EditorTexto';

export interface FormInputs {
  title: string;
  content: string;
}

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
  siteId: string;
}

export const FormResources = ({ resources, siteId }: Props) => {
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
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const onSubmit = async (data: FormInputs) => {
    setLoading(true);
    setMessage('');

    try {
      const result = await createResource({
        title: data.title,
        content: data.content,
        category,
        imageUrl,
        siteId,
      });

      if (result.success) {
        reset();
        setCategory('');
        setImageUrl('');
        Swal.fire('Éxito', 'Recurso creado', 'success');
        window.location.reload();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    const confirm = await Swal.fire({
      title: '¿Eliminar?',
      icon: 'warning',
      showCancelButton: true,
    });

    if (confirm.isConfirmed) {
      try {
        await deleteResource(id);
        Swal.fire('Éxito', 'Recurso eliminado', 'success');
        window.location.reload();
      } catch (error) {
        Swal.fire('Error', 'Error al eliminar', 'error');
      }
    }
  };

  const handleToggleFeatured = async (id: string) => {
    try {
      await toggleFeatured(id);
      Swal.fire('Éxito', 'Estado actualizado', 'success');
      window.location.reload();
    } catch (error) {
      Swal.fire('Error', 'Error al actualizar', 'error');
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
          Gestionar Recursos
        </h2>
        <p className="mt-1 text-sm/6 text-gray-600">
          Aca puedes crear y gestionar recursos, reflexiones y oraciones.
        </p>

        {message && <p className="mt-1 text-sm/6 text-indigo-500">{message}</p>}

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
          <div className="sm:col-span-3">
            <label
              htmlFor="title"
              className="block text-sm/6 font-medium text-gray-900"
            >
              Título
            </label>
            <div className="mt-2">
              <input
                type="text"
                id="title"
                placeholder="Ingresa el título"
                {...register('title', { required: true })}
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
              />
            </div>
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="category"
              className="block text-sm/6 font-medium text-gray-900"
            >
              Categoría
            </label>
            <div className="mt-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
              >
                <option value="">Seleccionar categoría</option>
                <option value="Oración">Oración</option>
                <option value="Reflexión">Reflexión</option>
                <option value="Frase">Frase</option>
              </select>
            </div>
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="content"
              className="block text-sm/6 font-medium text-gray-900"
            >
              Contenido
            </label>
            <div className="mt-2">
              <EditorTexto
                name="content"
                control={control}
                maxCharacters={1000}
              />
            </div>
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="imageUrl"
              className="block text-sm/6 font-medium text-gray-900"
            >
              Imagen (opcional)
            </label>
            <div className="mt-2">
              <input
                type="file"
                id="imageUrl"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setImageUrl(reader.result as string);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                accept="image/*"
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
              />
            </div>
          </div>

          <div className="sm:col-span-6 text-end">
            <button className="bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-600 hover:text-white transition-all disabled:bg-slate-900 disabled:text-slate-400">
              {loading ? 'Creando...' : 'Crear recurso'}
            </button>
          </div>
        </div>
      </form>

      {/* Lista de recursos */}
      <div className="border-t pt-8">
        <h3 className="text-xl font-bold mb-6">Recursos ({resources.length})</h3>

        <div className="space-y-4">
          {resources.map((resource) => (
            <div key={resource.id} className="border border-gray-200 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold">{resource.title}</h4>
                  {resource.category && (
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded mt-1 inline-block">
                      {resource.category}
                    </span>
                  )}
                </div>
                {resource.featured && (
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                    Destacado
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {resource.content}
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() => handleToggleFeatured(resource.id)}
                  className={`px-3 py-1 text-sm rounded transition ${
                    resource.featured
                      ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                      : 'bg-gray-300 text-gray-800 hover:bg-gray-400'
                  }`}
                >
                  {resource.featured ? 'Destacado' : 'Destacar'}
                </button>
                <button
                  onClick={() => handleDelete(resource.id)}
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
