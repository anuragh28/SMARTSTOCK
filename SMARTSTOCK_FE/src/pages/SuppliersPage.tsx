import { Icon } from '@iconify/react'

type Supplier = {
  initial: string
  name: string
  id: string
  contact: string
  email: string
  phone: string
  location: string
  active: boolean
  rating: string
}

const suppliers: Supplier[] = [
  {
    initial: 'G',
    name: 'Global Tech Solutions',
    id: 'SUP-2024-001',
    contact: 'Robert Maxwell',
    email: 'r.max@globaltech.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, USA',
    active: true,
    rating: '4.8',
  },
  {
    initial: 'E',
    name: 'Eco Logistics Corp',
    id: 'SUP-2024-042',
    contact: 'Sarah Jenkins',
    email: 's.jenkins@ecolog.net',
    phone: '+44 20 7946 0012',
    location: 'London, UK',
    active: true,
    rating: '4.5',
  },
  {
    initial: 'Z',
    name: 'Zenith Manufacturing',
    id: 'SUP-2024-089',
    contact: 'Li Wei',
    email: 'l.wei@zenith-mfg.cn',
    phone: '+86 21 6543 2109',
    location: 'Shanghai, China',
    active: false,
    rating: '4.2',
  },
]

const activeBadge =
  'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20'
const inactiveBadge =
  'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'

export default function SuppliersPage() {
  return (
    <>
      {/* Actions Bar */}
      <div className="flex flex-col xl:flex-row items-center justify-between gap-6 mb-8">
        <div className="relative w-full xl:w-96">
          <Icon
            icon="lucide:search"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search suppliers by name or ID..."
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm transition-all outline-none focus:ring-4 focus:ring-indigo-600/10"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
            <Icon icon="lucide:filter" className="text-lg" />
            Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
            <Icon icon="lucide:download" className="text-lg" />
            Export
          </button>
          <button
            id="add-supplier-btn"
            className="flex items-center gap-2 px-6 py-2.5 bg-[#4F46E5] text-white rounded-xl text-sm font-bold hover:bg-[#4338CA] shadow-md shadow-indigo-200 dark:shadow-none transition-all transform active:scale-[0.97]"
          >
            <Icon icon="lucide:plus" className="text-lg" />
            Add Supplier
          </button>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-indigo-50/50 dark:bg-indigo-900/10 border-b border-slate-100 dark:border-slate-800">
                <th className="px-8 py-5 text-xs font-bold text-indigo-900/60 dark:text-indigo-400 uppercase tracking-widest">
                  Supplier Name
                </th>
                <th className="px-8 py-5 text-xs font-bold text-indigo-900/60 dark:text-indigo-400 uppercase tracking-widest">
                  Contact Person
                </th>
                <th className="px-8 py-5 text-xs font-bold text-indigo-900/60 dark:text-indigo-400 uppercase tracking-widest">
                  Email &amp; Phone
                </th>
                <th className="px-8 py-5 text-xs font-bold text-indigo-900/60 dark:text-indigo-400 uppercase tracking-widest">
                  Location
                </th>
                <th className="px-8 py-5 text-xs font-bold text-indigo-900/60 dark:text-indigo-400 uppercase tracking-widest">
                  Status
                </th>
                <th className="px-8 py-5 text-xs font-bold text-indigo-900/60 dark:text-indigo-400 uppercase tracking-widest">
                  Rating
                </th>
                <th className="px-8 py-5 text-xs font-bold text-indigo-900/60 dark:text-indigo-400 uppercase tracking-widest text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {suppliers.map((supplier) => (
                <tr
                  key={supplier.id}
                  className="table-row-hover transition-colors group"
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-lg">
                        {supplier.initial}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {supplier.name}
                        </p>
                        <p className="text-xs text-slate-400 font-medium">
                          ID: {supplier.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {supplier.contact}
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm text-slate-900 dark:text-slate-300 font-medium">
                      {supplier.email}
                    </p>
                    <p className="text-xs text-slate-400">{supplier.phone}</p>
                  </td>
                  <td className="px-8 py-5 text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Icon icon="lucide:map-pin" className="text-slate-400" />
                      {supplier.location}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span
                      className={
                        supplier.active ? activeBadge : inactiveBadge
                      }
                    >
                      {supplier.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-0.5">
                      <Icon
                        icon="material-symbols:star"
                        className="text-amber-400 text-lg"
                      />
                      <span className="text-sm font-bold ml-1 dark:text-slate-300">
                        {supplier.rating}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">
                        <Icon icon="lucide:edit-3" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors">
                        <Icon icon="lucide:trash-2" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-8 py-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/50 flex items-center justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing{' '}
            <span className="font-bold text-slate-900 dark:text-white">1</span>{' '}
            to{' '}
            <span className="font-bold text-slate-900 dark:text-white">10</span>{' '}
            of{' '}
            <span className="font-bold text-slate-900 dark:text-white">48</span>{' '}
            suppliers
          </p>
          <div className="flex items-center gap-2">
            <button
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 disabled:opacity-50 transition-colors shadow-sm"
              disabled
            >
              <Icon icon="lucide:chevron-left" className="text-xl" />
            </button>
            <button className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold text-sm shadow-md shadow-indigo-100">
              1
            </button>
            <button className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
              2
            </button>
            <button className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
              3
            </button>
            <span className="px-2 text-slate-400">...</span>
            <button className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
              5
            </button>
            <button className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors shadow-sm">
              <Icon icon="lucide:chevron-right" className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
