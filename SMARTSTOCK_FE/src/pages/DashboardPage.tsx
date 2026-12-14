import { Icon } from '@iconify/react'

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Actions */}
      <div className="flex items-center justify-end gap-3">
        <button
          id="btn-export"
          className="inline-flex items-center justify-center px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors dark:bg-slate-800 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700 dark:focus:ring-offset-slate-900"
        >
          <Icon icon="lucide:download" className="mr-2 -ml-1" />
          Export Report
        </button>
        <button
          id="btn-create-order"
          className="inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors dark:focus:ring-offset-slate-900"
        >
          <Icon icon="lucide:plus" className="mr-2 -ml-1" />
          New Order
        </button>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Stat Card 1 */}
        <div className="bg-surface rounded-xl border border-slate-200 p-5 shadow-sm dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Total Inventory Value
            </p>
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <Icon icon="lucide:indian-rupee" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              ₹2.4Cr
            </p>
            <p className="text-sm font-medium text-success flex items-center">
              <Icon icon="lucide:trending-up" className="mr-1" />
              4.2%
            </p>
          </div>
          <p className="text-xs text-slate-500 mt-1 dark:text-slate-400">
            vs last month
          </p>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-surface rounded-xl border border-slate-200 p-5 shadow-sm dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Active Orders
            </p>
            <div className="p-2 bg-info/10 rounded-lg text-info">
              <Icon icon="lucide:shopping-bag" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              234
            </p>
            <p className="text-sm font-medium text-success flex items-center">
              <Icon icon="lucide:trending-up" className="mr-1" />
              12.5%
            </p>
          </div>
          <p className="text-xs text-slate-500 mt-1 dark:text-slate-400">
            Pending fulfillment
          </p>
        </div>

        {/* Stat Card 3 */}
        <div className="bg-surface rounded-xl border border-slate-200 p-5 shadow-sm dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Low Stock Items
            </p>
            <div className="p-2 bg-warning/10 rounded-lg text-warning">
              <Icon icon="lucide:alert-triangle" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              12
            </p>
            <p className="text-sm font-medium text-danger flex items-center">
              <Icon icon="lucide:trending-up" className="mr-1" />2
            </p>
          </div>
          <p className="text-xs text-slate-500 mt-1 dark:text-slate-400">
            Requires reordering
          </p>
        </div>

        {/* Stat Card 4 */}
        <div className="bg-surface rounded-xl border border-slate-200 p-5 shadow-sm dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Warehouses Online
            </p>
            <div className="p-2 bg-success/10 rounded-lg text-success">
              <Icon icon="lucide:server" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              3<span className="text-lg text-slate-500 font-normal">/3</span>
            </p>
            <p className="text-sm font-medium text-slate-500 flex items-center dark:text-slate-400">
              <Icon icon="lucide:minus" className="mr-1" />
              0%
            </p>
          </div>
          <p className="text-xs text-slate-500 mt-1 dark:text-slate-400">
            All systems operational
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders Table (Spans 2 cols on lg) */}
        <div className="lg:col-span-2 bg-surface rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col dark:bg-slate-800 dark:border-slate-700">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recent Orders
            </h2>
            <a
              href="#"
              id="link-view-all-orders"
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              View all
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th
                    scope="col"
                    className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400"
                  >
                    Order ID
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400"
                  >
                    Customer
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400"
                  >
                    Amount
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400"
                  >
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-surface divide-y divide-slate-200 dark:bg-slate-800 dark:divide-slate-700">
                {/* Row 1 */}
                <tr className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-700/50">
                  <td className="px-5 py-4 whitespace-nowrap text-sm font-medium text-primary">
                    <a href="#" id="order-1">
                      ORD-8492
                    </a>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900 font-medium dark:text-slate-200">
                      TechSolutions India
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      B2B Client
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning/10 text-warning border border-warning/20">
                      Pending
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-900 text-right font-medium dark:text-slate-200">
                    ₹1,45,000
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500 text-right dark:text-slate-400">
                    Nov 12, 2024
                  </td>
                </tr>
                {/* Row 2 */}
                <tr className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-700/50">
                  <td className="px-5 py-4 whitespace-nowrap text-sm font-medium text-primary">
                    <a href="#" id="order-2">
                      ORD-8491
                    </a>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900 font-medium dark:text-slate-200">
                      Priya Desai
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Retail
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-info/10 text-info border border-info/20">
                      Shipped
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-900 text-right font-medium dark:text-slate-200">
                    ₹85,500
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500 text-right dark:text-slate-400">
                    Nov 11, 2024
                  </td>
                </tr>
                {/* Row 3 */}
                <tr className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-700/50">
                  <td className="px-5 py-4 whitespace-nowrap text-sm font-medium text-primary">
                    <a href="#" id="order-3">
                      ORD-8490
                    </a>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900 font-medium dark:text-slate-200">
                      Global Corp
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      B2B Client
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success border border-success/20">
                      Delivered
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-900 text-right font-medium dark:text-slate-200">
                    ₹3,20,000
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500 text-right dark:text-slate-400">
                    Nov 10, 2024
                  </td>
                </tr>
                {/* Row 4 */}
                <tr className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-700/50">
                  <td className="px-5 py-4 whitespace-nowrap text-sm font-medium text-primary">
                    <a href="#" id="order-4">
                      ORD-8489
                    </a>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900 font-medium dark:text-slate-200">
                      Amit Kumar
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Retail
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-danger/10 text-danger border border-danger/20">
                      Cancelled
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-900 text-right font-medium dark:text-slate-200">
                    ₹12,400
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500 text-right dark:text-slate-400">
                    Nov 10, 2024
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Inventory Alerts */}
        <div className="bg-surface rounded-xl border border-slate-200 shadow-sm flex flex-col dark:bg-slate-800 dark:border-slate-700">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Inventory Alerts
            </h2>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-danger/10 text-danger">
              12 Items
            </span>
          </div>

          <div className="p-5 flex-1 overflow-y-auto">
            <ul className="space-y-4">
              {/* Alert 1: Out of Stock */}
              <li className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-danger/10 text-danger">
                    <Icon icon="lucide:x-circle" className="text-lg" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
                    Dell XPS 15 Laptop
                  </p>
                  <p className="text-xs text-slate-500 mb-1 dark:text-slate-400">
                    SKU: LAP-DELL-XPS15-001
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-danger">
                      Out of Stock
                    </span>
                    <span className="text-xs text-slate-400">
                      • Mumbai Central
                    </span>
                  </div>
                </div>
              </li>

              {/* Alert 2: Low Stock */}
              <li className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-warning/10 text-warning">
                    <Icon icon="lucide:alert-triangle" className="text-lg" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
                    iPhone 14 Pro 256GB
                  </p>
                  <p className="text-xs text-slate-500 mb-1 dark:text-slate-400">
                    SKU: MOB-APL-IP14P-256
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-warning">
                      Low Stock: 4 left
                    </span>
                    <span className="text-xs text-slate-400">• Pune Hub</span>
                  </div>
                </div>
              </li>

              {/* Alert 3: Low Stock */}
              <li className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-warning/10 text-warning">
                    <Icon icon="lucide:alert-triangle" className="text-lg" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
                    LG 27&quot; 4K Monitor
                  </p>
                  <p className="text-xs text-slate-500 mb-1 dark:text-slate-400">
                    SKU: MON-LG-27UL650
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-warning">
                      Low Stock: 8 left
                    </span>
                    <span className="text-xs text-slate-400">
                      • Delhi North
                    </span>
                  </div>
                </div>
              </li>

              {/* Alert 4: Low Stock */}
              <li className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-warning/10 text-warning">
                    <Icon icon="lucide:alert-triangle" className="text-lg" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
                    Mechanical Keyboard MX
                  </p>
                  <p className="text-xs text-slate-500 mb-1 dark:text-slate-400">
                    SKU: KEY-MX-MECH-01
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-warning">
                      Low Stock: 12 left
                    </span>
                    <span className="text-xs text-slate-400">
                      • Mumbai Central
                    </span>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 rounded-b-xl dark:bg-slate-800/50 dark:border-slate-700">
            <button
              id="btn-create-po"
              className="w-full text-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Create Purchase Order
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
