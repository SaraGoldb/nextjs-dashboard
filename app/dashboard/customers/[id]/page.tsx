import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomerById, fetchInvoicesByCustomerId } from '@/app/lib/data';
import { lusitana } from '@/app/ui/fonts';
import Image from 'next/image';
import { formatDateToLocal } from '@/app/lib/utils';
import InvoiceStatus from '@/app/ui/invoices/status';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customer Details',
};

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const [customer, invoices] = await Promise.all([
      fetchCustomerById(id),
      fetchInvoicesByCustomerId(id)
    ]);

  if (!customer) {
    notFound();
  }

  return (
    <main>
      <div className="flex items-center gap-4 mb-8">
        <Image
          src={customer.image_url}
          className="rounded-full"
          width={64}
          height={64}
          alt={`${customer.name}'s profile picture`}
        />
        <div>
          <h1 className={`${lusitana.className} text-2xl`}>{customer.name}</h1>
          <p className="text-gray-500">{customer.email}</p>
        </div>
      </div>

      <div className="rounded-lg bg-gray-50 p-2 md:pt-0">
        <table className="min-w-full text-gray-900">
          <thead className="text-left text-sm font-normal">
            <tr>
              <th className="px-3 py-5 font-medium">Amount</th>
              <th className="px-3 py-5 font-medium">Date</th>
              <th className="px-3 py-5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {invoices.map((invoice) => (
              <tr
                key={invoice.id}
                className="w-full border-b py-3 text-sm last-of-type:border-none"
              >
                <td className="whitespace-nowrap px-3 py-3">{invoice.amount}</td>
                <td className="whitespace-nowrap px-3 py-3">{formatDateToLocal(invoice.date)}</td>
                <td className="whitespace-nowrap px-3 py-3">
                  <InvoiceStatus status={invoice.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex justify-end">
        <Link 
            href="/dashboard/customers" 
            className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        > 
            ← Back 
        </Link>
      </div>
    </main>
  );
}