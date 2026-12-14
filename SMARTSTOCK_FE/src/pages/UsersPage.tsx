import { Icon } from '@iconify/react'

export default function UsersPage() {
  return (
    <>
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/30 text-primary rounded-xl">
              <Icon icon="lucide:users" className="text-2xl" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">24</p>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Total Members
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 rounded-xl">
              <Icon icon="lucide:user-check" className="text-2xl" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">21</p>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Active Users
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-amber-50 dark:bg-amber-900/30 text-amber-600 rounded-xl">
              <Icon icon="lucide:shield-check" className="text-2xl" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">6</p>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            System Admins
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-purple-50 dark:bg-purple-900/30 text-purple-600 rounded-xl">
              <Icon icon="lucide:clock" className="text-2xl" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">3</p>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Pending Invitations
          </p>
        </div>
      </div>

      {/* Table Controls */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 card-shadow mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center flex-1 max-w-md relative">
            <Icon
              icon="lucide:search"
              className="absolute left-4 text-slate-400 text-lg"
            />
            <input
              type="text"
              placeholder="Search users by name, email or role..."
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:bg-white dark:focus:bg-slate-800 transition-all text-slate-900 dark:text-white"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <Icon icon="lucide:filter" className="text-lg" />
              Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <Icon icon="lucide:download" className="text-lg" />
              Export
            </button>
            <button
              id="btn-add-user"
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-primary hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-100 dark:shadow-none transition-all active:scale-95"
            >
              <Icon icon="lucide:plus" className="text-lg" />
              Add New User
            </button>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 card-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-primary dark:bg-indigo-700">
                <th className="px-6 py-4 text-[11px] font-bold text-white uppercase tracking-[0.1em]">
                  User
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-white uppercase tracking-[0.1em]">
                  Role
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-white uppercase tracking-[0.1em]">
                  Permissions
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-white uppercase tracking-[0.1em]">
                  Status
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-white uppercase tracking-[0.1em] text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {/* User Row 1 */}
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus"
                      className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100"
                      alt="Avatar"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        Marcus Thorne
                      </p>
                      <p className="text-xs text-slate-500">
                        marcus.t@smartstock.erp
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-2.5 py-1 text-[10px] font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-lg uppercase tracking-wider">
                    Super Admin
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 rounded">
                      Full Access
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 rounded">
                      Billing
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success"></span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Active
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                      <Icon icon="lucide:edit-3" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                      <Icon icon="lucide:trash-2" />
                    </button>
                  </div>
                </td>
              </tr>
              {/* User Row 2 */}
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
                      className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100"
                      alt="Avatar"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        Sarah Jenkins
                      </p>
                      <p className="text-xs text-slate-500">
                        s.jenkins@smartstock.erp
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-2.5 py-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-lg uppercase tracking-wider">
                    Inventory Manager
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 rounded">
                      Stock Control
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 rounded">
                      Reports
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success"></span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Active
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                      <Icon icon="lucide:edit-3" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                      <Icon icon="lucide:trash-2" />
                    </button>
                  </div>
                </td>
              </tr>
              {/* User Row 3 */}
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Liam"
                      className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100"
                      alt="Avatar"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {"Liam O'Connor"}
                      </p>
                      <p className="text-xs text-slate-500">
                        liam.o@smartstock.erp
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-2.5 py-1 text-[10px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400 rounded-lg uppercase tracking-wider">
                    Purchase Agent
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 rounded">
                      Orders
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 rounded">
                      Vendors
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                    <span className="text-xs font-bold text-slate-500">
                      Inactive
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                      <Icon icon="lucide:edit-3" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                      <Icon icon="lucide:trash-2" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Showing{' '}
            <span className="text-slate-900 dark:text-white">1-10</span> of 24
            members
          </p>
          <div className="flex items-center gap-2">
            <button
              className="p-2 text-slate-400 hover:text-primary border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 disabled:opacity-50 transition-colors"
              disabled
            >
              <Icon icon="lucide:chevron-left" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center text-[11px] font-bold bg-primary text-white rounded-lg">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center text-[11px] font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
              2
            </button>
            <button className="w-8 h-8 flex items-center justify-center text-[11px] font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
              3
            </button>
            <button className="p-2 text-slate-400 hover:text-primary border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 transition-colors">
              <Icon icon="lucide:chevron-right" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
