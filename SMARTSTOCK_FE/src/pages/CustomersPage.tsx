import { Icon } from '@iconify/react'

export default function CustomersPage() {
  return (
    <>
      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg">
              <Icon icon="lucide:users-2" className="text-xl" />
            </div>
            <span className="text-xs font-semibold text-[#10B981] px-2 py-0.5 bg-green-50 dark:bg-green-900/10 rounded-full">
              +12%
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            2,845
          </p>
          <p className="text-xs text-gray-500 dark:text-slate-400">
            Total Customers
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg">
              <Icon icon="lucide:zap" className="text-xl" />
            </div>
            <span className="text-xs font-semibold text-[#10B981] px-2 py-0.5 bg-green-50 dark:bg-green-900/10 rounded-full">
              +4%
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            1,420
          </p>
          <p className="text-xs text-gray-500 dark:text-slate-400">
            Active Accounts
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg">
              <Icon icon="lucide:star" className="text-xl" />
            </div>
            <span className="text-xs font-semibold text-gray-400 dark:text-slate-500">
              Stable
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">184</p>
          <p className="text-xs text-gray-500 dark:text-slate-400">
            Enterprise Clients
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg">
              <Icon icon="lucide:alert-circle" className="text-xl" />
            </div>
            <span className="text-xs font-semibold text-[#F59E0B] px-2 py-0.5 bg-amber-50 dark:bg-amber-900/10 rounded-full">
              -2%
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">12</p>
          <p className="text-xs text-gray-500 dark:text-slate-400">
            Pending Actions
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-4 mb-6 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4 justify-between">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Icon
                icon="lucide:search"
                className="text-gray-400 dark:text-slate-500 text-lg"
              />
            </div>
            <input
              type="text"
              placeholder="Search by name, email or company..."
              className="block w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-slate-700 rounded-xl bg-gray-50/50 dark:bg-slate-800/50 dark:text-slate-200 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 dark:border-slate-700 rounded-xl text-sm font-medium text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
              <Icon icon="lucide:filter" className="text-lg" />
              Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 dark:border-slate-700 rounded-xl text-sm font-medium text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
              <Icon icon="lucide:download" className="text-lg" />
              Export
            </button>
            <div className="h-8 w-px bg-gray-200 dark:bg-slate-700 mx-1 hidden lg:block"></div>
            <select className="bg-transparent border-none text-sm font-medium text-gray-600 dark:text-slate-400 focus:ring-0 cursor-pointer outline-none">
              <option>Status: All</option>
              <option>Active</option>
              <option>Inactive</option>
              <option>Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-slate-800/30 border-b border-gray-100 dark:border-slate-800">
                <th className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 dark:bg-slate-800"
                  />
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                  Phone
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                  Joined Date
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              <tr className="table-row-hover transition-colors">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 dark:bg-slate-800"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs">
                      AW
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">
                        Alex West
                      </p>
                      <p className="text-xs text-gray-500 dark:text-slate-500">
                        alex@techflow.com
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-gray-700 dark:text-slate-300">
                    TechFlow Inc.
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-slate-500">
                    SaaS / Electronics Retailer
                  </p>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 dark:bg-green-900/20 text-[#10B981]">
                    Active
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">
                  +91 98765 43210
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">
                  Oct 12, 2023
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-gray-400 dark:text-slate-500 hover:text-indigo-600 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
                      <Icon icon="lucide:edit-2" />
                    </button>
                    <button className="p-2 text-gray-400 dark:text-slate-500 hover:text-blue-500 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
                      <Icon icon="lucide:external-link" />
                    </button>
                    <button className="p-2 text-gray-400 dark:text-slate-500 hover:text-red-500 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
                      <Icon icon="lucide:trash-2" />
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="table-row-hover transition-colors">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 dark:bg-slate-800"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center font-bold text-xs">
                      SM
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">
                        Sarah Miller
                      </p>
                      <p className="text-xs text-gray-500 dark:text-slate-500">
                        sarah.m@retailco.org
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-gray-700 dark:text-slate-300">
                    RetailCo Solutions
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-slate-500">
                    Consumer Goods
                  </p>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 dark:bg-slate-800 text-[#6B7280]">
                    Inactive
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">
                  +91 99887 76655
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">
                  Sep 28, 2023
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-gray-400 dark:text-slate-500 hover:text-indigo-600 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
                      <Icon icon="lucide:edit-2" />
                    </button>
                    <button className="p-2 text-gray-400 dark:text-slate-500 hover:text-blue-500 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
                      <Icon icon="lucide:external-link" />
                    </button>
                    <button className="p-2 text-gray-400 dark:text-slate-500 hover:text-red-500 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
                      <Icon icon="lucide:trash-2" />
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="table-row-hover transition-colors">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 dark:bg-slate-800"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
                      alt="Avatar"
                      className="w-10 h-10 rounded-full border border-gray-100 dark:border-slate-800"
                    />
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">
                        Michael Chen
                      </p>
                      <p className="text-xs text-gray-500 dark:text-slate-500">
                        m.chen@logistix.com
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-gray-700 dark:text-slate-300">
                    Logistix Global
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-slate-500">
                    Supply Chain &amp; Electronics
                  </p>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-900/20 text-[#F59E0B]">
                    Pending
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">
                  +91 91234 56789
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">
                  Oct 05, 2023
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-gray-400 dark:text-slate-500 hover:text-indigo-600 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
                      <Icon icon="lucide:edit-2" />
                    </button>
                    <button className="p-2 text-gray-400 dark:text-slate-500 hover:text-blue-500 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
                      <Icon icon="lucide:external-link" />
                    </button>
                    <button className="p-2 text-gray-400 dark:text-slate-500 hover:text-red-500 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
                      <Icon icon="lucide:trash-2" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 bg-gray-50/50 dark:bg-slate-800/30 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
          <p className="text-sm text-gray-500 dark:text-slate-500">
            Showing{' '}
            <span className="font-semibold text-gray-900 dark:text-slate-300">
              1
            </span>{' '}
            to{' '}
            <span className="font-semibold text-gray-900 dark:text-slate-300">
              10
            </span>{' '}
            of{' '}
            <span className="font-semibold text-gray-900 dark:text-slate-300">
              2,845
            </span>{' '}
            results
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-400 dark:text-slate-600 cursor-not-allowed">
              Previous
            </button>
            <button className="px-3 py-1.5 border border-indigo-600 bg-indigo-600 text-white rounded-lg text-sm font-medium shadow-sm transition-all">
              1
            </button>
            <button className="px-3 py-1.5 border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors">
              2
            </button>
            <button className="px-3 py-1.5 border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors">
              3
            </button>
            <span className="text-gray-400 dark:text-slate-600 px-1">...</span>
            <button className="px-3 py-1.5 border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <div
        id="customer-modal"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay hidden"
      >
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
          <div className="p-6 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Customer Profile
            </h2>
            <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-slate-300">
              <Icon icon="lucide:x" className="text-2xl" />
            </button>
          </div>
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-24 h-24 rounded-3xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-3xl mb-4">
                  AW
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-green-50 dark:bg-green-900/20 text-[#10B981]">
                  Active Client
                </span>
              </div>
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Alex West
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-slate-400">
                    Chief Executive Officer at TechFlow Inc.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-1">
                      Email Address
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-slate-200">
                      alex@techflow.com
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-1">
                      Phone Number
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-slate-200">
                      +91 98765 43210
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-1">
                      Industry
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-slate-200">
                      SaaS &amp; Electronics
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-1">
                      Tier
                    </p>
                    <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 font-bold">
                      Enterprise Premium
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">
                      Purchase History
                    </p>
                    <a
                      href="#"
                      className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      VIEW LEDGER
                    </a>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600 dark:text-slate-400">
                        ORD-9921 • Oct 2023
                      </span>
                      <span className="font-bold text-gray-900 dark:text-slate-200">
                        ₹1,24,400.00
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600 dark:text-slate-400">
                        ORD-8820 • Sep 2023
                      </span>
                      <span className="font-bold text-gray-900 dark:text-slate-200">
                        ₹8,500.00
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 border-t border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/30 flex justify-end gap-3">
            <button className="px-6 py-2.5 text-sm font-semibold text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-xl transition-colors">
              Close
            </button>
            <button className="px-6 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-all">
              Edit Details
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
