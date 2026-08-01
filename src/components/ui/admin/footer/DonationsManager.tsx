import { getDonations } from '@/actions/auth/footer/donations/get-donations';
import { createDonation } from '@/actions/auth/footer/donations/create';
import { removeDonation } from '@/actions/auth/footer/donations/remove';

export default async function DonationsManager({ siteId }: { siteId: string }) {
  const donations = await getDonations(siteId);

  return (
    <div className="mt-10">
      <h2 className="text-base/7 font-semibold text-gray-900">Donaciones</h2>
      <p className="mt-1 text-sm/6 text-gray-600">Agrega cuentas bancarias para informar a los usuarios.</p>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Banco</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Nº Cuenta</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Titular</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Moneda</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {donations.map((d: any) => (
              <tr key={d.id}>
                <td className="px-4 py-2">{d.bankName}</td>
                <td className="px-4 py-2 font-mono">{d.accountNumber}</td>
                <td className="px-4 py-2">{d.accountHolder || '-'}</td>
                <td className="px-4 py-2">{d.currency || '-'}</td>
                <td className="px-4 py-2 text-right">
                  <form action={async () => { 'use server'; await removeDonation(d.id); }}>
                    <button className="text-red-600 hover:underline">Eliminar</button>
                  </form>
                </td>
              </tr>
            ))}
            {donations.length === 0 && (
              <tr>
                <td className="px-4 py-4 text-gray-500" colSpan={5}>No hay cuentas registradas.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <form className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4" action={async (formData: FormData) => { 'use server'; await createDonation(formData, siteId); }}>
        <input name="bankName" required placeholder="Banco" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm" />
        <input name="accountNumber" required placeholder="Nº de cuenta" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm" />
        <input name="accountHolder" placeholder="Titular (opcional)" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm" />
        <div className="flex gap-2 items-center">
          <input name="currency" placeholder="Moneda (ej. MXN)" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm" />
          <button className="bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-600 hover:text-white transition-all">Agregar</button>
        </div>
      </form>
    </div>
  );
}
