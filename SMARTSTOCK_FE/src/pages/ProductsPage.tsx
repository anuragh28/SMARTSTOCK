import { Icon } from '@iconify/react'

export default function ProductsPage() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Page Actions */}
      <div className="flex items-center justify-end gap-3">
        <button className="inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
          <Icon icon="lucide:plus" className="mr-2 -ml-1" />
          Add Product
        </button>
      </div>

      {/* Filter Bar & Table */}
      <div className="bg-surface rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col dark:bg-slate-800 dark:border-slate-700">
        {/* Filters */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-4">
            <select className="block w-40 pl-3 pr-10 py-2 text-sm border-slate-200 rounded-lg focus:ring-primary focus:border-primary dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200">
              <option>All Categories</option>
              <option>Laptops</option>
              <option>Phones</option>
            </select>
            <select className="block w-40 pl-3 pr-10 py-2 text-sm border-slate-200 rounded-lg focus:ring-primary focus:border-primary dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200">
              <option>All Warehouses</option>
              <option>Mumbai Central</option>
              <option>Pune Hub</option>
            </select>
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
                  SKU / Product
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Category
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Price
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
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-surface divide-y divide-slate-200 dark:bg-slate-800 dark:divide-slate-700">
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                <td className="px-5 py-4 whitespace-nowrap">
                  <input
                    type="checkbox"
                    className="rounded border-slate-300 text-primary focus:ring-primary"
                  />
                </td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-200">
                    Dell XPS 15 Laptop
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    LAP-DELL-XPS15-001
                  </div>
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500">
                  Laptops
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-900 text-right font-medium">
                  ₹1,45,000
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-center">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-danger/10 text-danger border border-danger/20">
                    Out of Stock
                  </span>
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-slate-400 hover:text-primary transition-colors mx-1">
                    <Icon icon="lucide:edit-2" />
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                <td className="px-5 py-4 whitespace-nowrap">
                  <input
                    type="checkbox"
                    className="rounded border-slate-300 text-primary focus:ring-primary"
                  />
                </td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-200">
                    iPhone 14 Pro 256GB
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    MOB-APL-IP14P-256
                  </div>
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500">
                  Phones
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-900 text-right font-medium">
                  ₹1,29,900
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-center">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning/10 text-warning border border-warning/20">
                    Low Stock
                  </span>
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-slate-400 hover:text-primary transition-colors mx-1">
                    <Icon icon="lucide:edit-2" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
