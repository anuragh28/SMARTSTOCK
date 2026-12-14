import { Icon } from '@iconify/react'

type PurchaseOrder = {
  poId: string
  supplier: string
  vendorId: string
  status: string
  statusClass: string
  items: string
  amount: string
  expectedDate: string
}

const purchaseOrders: PurchaseOrder[] = [
  {
    poId: 'PO-2024-089',
    supplier: 'Dell Technologies',
    vendorId: 'V-409',
    status: 'Sent',
    statusClass:
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-info/10 text-info border border-info/20',
    items: '150',
    amount: '₹1,25,00,000',
    expectedDate: 'Dec 01, 2024',
  },
  {
    poId: 'PO-2024-088',
    supplier: 'Apple Distribution',
    vendorId: 'V-410',
    status: 'Partially Received',
    statusClass:
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning/10 text-warning border border-warning/20',
    items: '50',
    amount: '₹45,50,000',
    expectedDate: 'Nov 20, 2024',
  },
]

export default function PurchaseOrdersPage() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-end gap-3">
        <button className="inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
          <Icon icon="lucide:plus" className="mr-2 -ml-1" />
          Create Purchase Order
        </button>
      </div>

      {/* Filter Bar & Table */}
      <div className="bg-surface rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col dark:bg-slate-800 dark:border-slate-700">
        {/* Filters */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-4">
            <select className="block w-40 pl-3 pr-10 py-2 text-sm border-slate-200 rounded-lg focus:ring-primary focus:border-primary dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200">
              <option>All Statuses</option>
              <option>Draft</option>
              <option>Sent</option>
              <option>Partially Received</option>
              <option>Received</option>
              <option>Cancelled</option>
            </select>
            <select className="block w-40 pl-3 pr-10 py-2 text-sm border-slate-200 rounded-lg focus:ring-primary focus:border-primary dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200">
              <option>All Suppliers</option>
              <option>Samsung Electronics</option>
              <option>Apple Distribution</option>
              <option>Dell Technologies</option>
            </select>
            <input
              type="date"
              className="block w-40 pl-3 pr-3 py-2 text-sm border-slate-200 rounded-lg focus:ring-primary focus:border-primary dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200"
            />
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
                  PO ID
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Supplier
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Items
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Amount
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Expected Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-surface divide-y divide-slate-200 dark:bg-slate-800 dark:divide-slate-700">
              {purchaseOrders.map((order) => (
                <tr
                  key={order.poId}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50"
                >
                  <td className="px-5 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      className="rounded border-slate-300 text-primary focus:ring-primary"
                    />
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <a href="#" className="text-sm font-medium text-primary">
                      {order.poId}
                    </a>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-200">
                      {order.supplier}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Vendor ID: {order.vendorId}
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className={order.statusClass}>{order.status}</span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-900 text-right font-medium dark:text-slate-200">
                    {order.items}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-900 text-right font-medium dark:text-slate-200">
                    {order.amount}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500 text-right dark:text-slate-400">
                    {order.expectedDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-700 dark:text-slate-400">
                Showing <span className="font-medium">1</span> to{' '}
                <span className="font-medium">2</span> of{' '}
                <span className="font-medium">45</span> results
              </p>
            </div>
            <div>
              <nav
                className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                aria-label="Pagination"
              >
                <a
                  href="#"
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-700"
                >
                  <span className="sr-only">Previous</span>
                  <Icon icon="lucide:chevron-left" className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  aria-current="page"
                  className="z-10 bg-primary/10 border-primary text-primary relative inline-flex items-center px-4 py-2 border text-sm font-medium"
                >
                  1
                </a>
                <a
                  href="#"
                  className="bg-white border-slate-300 text-slate-500 hover:bg-slate-50 relative inline-flex items-center px-4 py-2 border text-sm font-medium dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-700"
                >
                  2
                </a>
                <a
                  href="#"
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-700"
                >
                  <span className="sr-only">Next</span>
                  <Icon icon="lucide:chevron-right" className="h-5 w-5" />
                </a>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
