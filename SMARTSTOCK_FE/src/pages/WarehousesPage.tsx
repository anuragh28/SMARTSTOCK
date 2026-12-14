import { Icon } from '@iconify/react'

type Warehouse = {
  name: string
  location: string
  manager: string
  skus: string
  units: string
  capacity: string
  capacityClass: string
  status: string
  lastAudit: string
}

const warehouses: Warehouse[] = [
  {
    name: 'Mumbai Central',
    location: 'Mumbai, MH',
    manager: 'Amit Patel',
    skus: '450',
    units: '12,500 units',
    capacity: '78%',
    capacityClass: 'bg-primary h-2.5 rounded-full',
    status: 'Active',
    lastAudit: 'Nov 01, 2024',
  },
  {
    name: 'Pune Hub',
    location: 'Pune, MH',
    manager: 'Priya Singh',
    skus: '320',
    units: '8,200 units',
    capacity: '65%',
    capacityClass: 'bg-success h-2.5 rounded-full',
    status: 'Active',
    lastAudit: 'Oct 15, 2024',
  },
  {
    name: 'Delhi North',
    location: 'Delhi, DL',
    manager: 'Rajesh Kumar',
    skus: '280',
    units: '7,100 units',
    capacity: '82%',
    capacityClass: 'bg-warning h-2.5 rounded-full',
    status: 'Active',
    lastAudit: 'Oct 20, 2024',
  },
]

export default function WarehousesPage() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-end gap-3">
        <button className="inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
          <Icon icon="lucide:plus" className="mr-2 -ml-1" />
          Add Warehouse
        </button>
      </div>

      {/* Filter Bar & Table */}
      <div className="bg-surface rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col dark:bg-slate-800 dark:border-slate-700">
        {/* Tabs & View Toggles */}
        <div className="border-b border-slate-200 dark:border-slate-700 px-4 flex justify-between items-center">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <a
              href="#"
              className="border-primary text-primary whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm"
              aria-current="page"
            >
              Warehouses
            </a>
            <a
              href="#"
              className="border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm dark:text-slate-400 dark:hover:text-slate-300"
            >
              Transfers
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button className="p-1.5 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-md dark:bg-slate-700 dark:text-slate-300">
              <Icon icon="lucide:layout-grid" className="text-lg" />
            </button>
            <button className="p-1.5 text-primary bg-primary/10 rounded-md">
              <Icon icon="lucide:list" className="text-lg" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th
                  scope="col"
                  className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  <input
                    type="checkbox"
                    className="rounded border-slate-300 text-primary focus:ring-primary"
                  />
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Warehouse Name
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Manager
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  SKUs / Units
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Capacity
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Last Audit
                </th>
              </tr>
            </thead>
            <tbody className="bg-surface divide-y divide-slate-200 dark:bg-slate-800 dark:divide-slate-700">
              {warehouses.map((warehouse) => (
                <tr
                  key={warehouse.name}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50"
                >
                  <td className="px-5 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      className="rounded border-slate-300 text-primary focus:ring-primary"
                    />
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        <Icon icon="lucide:building-2" className="text-xl" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-slate-900 dark:text-slate-200">
                          {warehouse.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {warehouse.location}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900 dark:text-slate-200">
                      {warehouse.manager}
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-right">
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-200">
                      {warehouse.skus}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {warehouse.units}
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-center">
                    <div className="w-full bg-slate-200 rounded-full h-2.5 dark:bg-slate-700 mb-1">
                      <div
                        className={warehouse.capacityClass}
                        style={{ width: warehouse.capacity }}
                      ></div>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {warehouse.capacity}
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success border border-success/20">
                      {warehouse.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500 text-right dark:text-slate-400">
                    {warehouse.lastAudit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
