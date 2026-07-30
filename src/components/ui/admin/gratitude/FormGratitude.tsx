'use client';
import { addGratitudeItem, deleteGratitudeItem, updateGratitude } from '@/actions/auth/gratitude/update-gratitude';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import { Spinner } from '../spinner/Spinner';
import EditorTexto from '../editor/EditorTexto';

export interface FormInputs {
  title: string;
  description: string;
}

interface GratitudeItem {
  id: string;
  title: string;
  description: string;
  icon?: string | null;
  order: number;
}

interface Gratitude {
  id: string;
  title: string;
  description: string;
  items: GratitudeItem[];
  createdAt: Date;
  updatedAt: Date;
}

interface Props {
  gratitude?: Gratitude;
  siteId: string;
}

export const FormGratitude = ({ gratitude, siteId }: Props) => {
  const [loaded, setLoaded] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm<FormInputs>();

  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [items, setItems] = useState<GratitudeItem[]>(gratitude?.items || []);
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemIcon, setNewItemIcon] = useState('');

  const onSubmit = async (data: FormInputs) => {
    setLoading(true);
    setMessage('');

    const { title, description } = data;

    const result = await updateGratitude({
      id: gratitude?.id,
      title,
      description,
      siteId,
    });

    if (result.success) {
      setMessage(result.message || 'Se actualizó correctamente');
      setTimeout(() => {
        setMessage('');
      }, 3000);
    }
    setLoading(false);
  };

  const handleAddItem = async () => {
    if (!newItemTitle.trim() || !newItemDesc.trim()) {
      Swal.fire('Error', 'Completa todos los campos', 'error');
      return;
    }

    setLoading(true);
    try {
      const result = await addGratitudeItem({
        gratitudeId: gratitude?.id || '',
        title: newItemTitle,
        description: newItemDesc,
        icon: newItemIcon,
        order: items.length,
        siteId,
      });

      if (result.success) {
        setNewItemTitle('');
        setNewItemDesc('');
        setNewItemIcon('');
        Swal.fire('Éxito', 'Ítem agregado', 'success');
        window.location.reload();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = async (itemId: string) => {
    const confirm = await Swal.fire({
      title: '¿Eliminar?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
    });

    if (confirm.isConfirmed) {
      try {
        await deleteGratitudeItem(itemId);
        Swal.fire('Éxito', 'Ítem eliminado', 'success');
        window.location.reload();
      } catch (error) {
        Swal.fire('Error', 'Error al eliminar', 'error');
      }
    }
  };

  useEffect(() => {
    if (!message) return;
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      },
    });
    Toast.fire({
      icon: 'success',
      title: message,
    });
  }, [message]);

  useEffect(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (gratitude) {
      setValue('title', gratitude.title);
      setValue('description', gratitude.description);
    }
  }, []);

  if (!loaded) {
    return <Spinner />;
  }

  return (
    <div className="w-full space-y-8 px-10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-base/7 font-semibold text-gray-900">
          Sección de Gratitud
        </h2>
        <p className="mt-1 text-sm/6 text-gray-600">
          Aca puedes configurar la información de la sección de gratitud.
        </p>

        {message && <p className="mt-1 text-sm/6 text-indigo-500">{message}</p>}

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
          <div className="sm:col-span-3">
            <label
              htmlFor="title"
              className="block text-sm/6 font-medium text-gray-900"
            >
              Titulo
            </label>
            <div className="mt-2">
              <input
                type="text"
                id="title"
                placeholder="Ingresa el titulo"
                {...register('title', { required: true })}
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
              />
            </div>
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="description"
              className="block text-sm/6 font-medium text-gray-900"
            >
              Descripción
            </label>
            <div className="mt-2">
              <EditorTexto
                name="description"
                control={control}
                defaultValue={gratitude?.description}
                maxCharacters={500}
              />
            </div>
          </div>

          <div className="sm:col-span-3 text-end">
            <button className="bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-600 hover:text-white transition-all disabled:bg-slate-900 disabled:text-slate-400">
              {loading ? 'Cargando...' : 'Guardar'}
            </button>
          </div>
        </div>
      </form>

      {/* Gestión de ítems */}
      <div className="border-t pt-8">
        <h3 className="text-xl font-bold mb-6">Ítems de Gratitud</h3>

        {/* Agregar nuevo ítem */}
        <div className="bg-gray-50 p-6 rounded-lg mb-6 space-y-4">
          <h4 className="font-semibold">Agregar nuevo ítem</h4>

          <input
            type="text"
            value={newItemTitle}
            onChange={(e) => setNewItemTitle(e.target.value)}
            placeholder="Ej: La vida"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            value={newItemDesc}
            onChange={(e) => setNewItemDesc(e.target.value)}
            placeholder="Ej: Cada amanecer es una nueva oportunidad"
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="file"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => {
                  setNewItemIcon(reader.result as string);
                };
                reader.readAsDataURL(file);
              }
            }}
            accept="image/*"
            placeholder="Imagen (opcional)"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleAddItem}
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 transition"
          >
            {loading ? 'Agregando...' : 'Agregar ítem'}
          </button>
        </div>

        {/* Lista de ítems */}
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 p-4 rounded-lg flex justify-between items-start"
            >
              <div className="flex-1">
                <h5 className="font-semibold">{item.title}</h5>
                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                {item.icon && <p className="text-2xl mt-2">{item.icon}</p>}
              </div>
              <button
                onClick={() => handleDeleteItem(item.id)}
                className="ml-4 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
