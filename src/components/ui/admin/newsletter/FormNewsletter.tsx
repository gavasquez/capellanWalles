'use client';
import { updateNewsletter } from '@/actions/auth/newsletter/update-newsletter';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import { Spinner } from '../spinner/Spinner';
import EditorTexto from '../editor/EditorTexto';

export interface FormInputs {
  title: string;
  description: string;
  buttonText: string;
}

interface Newsletter {
  id: string;
  title: string;
  description: string;
  buttonText: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Props {
  newsletter?: Newsletter;
  siteId: string;
}

export const FormNewsletter = ({ newsletter, siteId }: Props) => {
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

  const onSubmit = async (data: FormInputs) => {
    setLoading(true);
    setMessage('');

    const { title, description, buttonText } = data;

    const result = await updateNewsletter({
      id: newsletter?.id,
      title,
      description,
      buttonText,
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
    if (newsletter) {
      setValue('title', newsletter.title);
      setValue('description', newsletter.description);
      setValue('buttonText', newsletter.buttonText);
    }
  }, []);

  if (!loaded) {
    return <Spinner />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full px-10">
      <h2 className="text-base/7 font-semibold text-gray-900">
        Sección de Newsletter
      </h2>
      <p className="mt-1 text-sm/6 text-gray-600">
        Aca puedes configurar la información de la sección de newsletter.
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
            htmlFor="buttonText"
            className="block text-sm/6 font-medium text-gray-900"
          >
            Texto del botón
          </label>
          <div className="mt-2">
            <input
              type="text"
              id="buttonText"
              placeholder="Ingresa el texto del botón"
              {...register('buttonText', { required: true })}
              className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
            />
          </div>
        </div>

        <div className="sm:col-span-6">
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
              defaultValue={newsletter?.description}
              maxCharacters={500}
            />
          </div>
        </div>

        <div className="sm:col-span-6 text-end">
          <button className="bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-600 hover:text-white transition-all disabled:bg-slate-900 disabled:text-slate-400">
            {loading ? 'Cargando...' : 'Guardar'}
          </button>
        </div>
      </div>
    </form>
  );
};
