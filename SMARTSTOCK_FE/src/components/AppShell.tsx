import { Icon } from '@iconify/react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { displayName, roleLabel } from '../lib/roles'

type NavItem = {
  label: string
  icon: string
  to?: string
}

const MAIN_NAV: NavItem[] = [
  { label: 'Dashboard', icon: 'lucide:layout-dashboard', to: '/dashboard' },
  { label: 'Products', icon: 'lucide:shopping-bag', to: '/products' },
  { label: 'Inventory', icon: 'lucide:box', to: '/inventory' },
  { label: 'Orders', icon: 'lucide:shopping-cart', to: '/orders' },
  { label: 'Purchase Orders', icon: 'lucide:truck', to: '/purchase-orders' },
  { label: 'Warehouses', icon: 'lucide:warehouse', to: '/warehouses' },
  { label: 'Customers', icon: 'lucide:users', to: '/customers' },
  { label: 'Suppliers', icon: 'lucide:building-2', to: '/suppliers' },
  { label: 'Reports', icon: 'lucide:bar-chart-3', to: '/reports' },
]

const ADMIN_NAV: NavItem[] = [
  { label: 'Team Management', icon: 'lucide:user-cog', to: '/users' },
  { label: 'Settings', icon: 'lucide:settings' },
]

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Real-time overview of your business' },
  '/products': { title: 'Products', subtitle: 'Product catalog, pricing and availability' },
  '/inventory': { title: 'Inventory', subtitle: 'Stock levels and movement history' },
  '/orders': { title: 'Orders', subtitle: 'Sales orders and fulfillment status' },
  '/purchase-orders': { title: 'Purchase Orders', subtitle: 'Procurement pipeline and receiving' },
  '/warehouses': { title: 'Warehouses', subtitle: 'Locations, capacity and stock transfers' },
  '/users': { title: 'Team Management', subtitle: 'System · User Administration' },
  '/customers': { title: 'Customer Database', subtitle: 'Manage enterprise relationships and CRM data' },
  '/suppliers': { title: 'Suppliers Management', subtitle: 'Manage vendors, contracts and procurement' },
  '/reports': { title: 'Reports & Analytics', subtitle: 'Business intelligence and performance overview' },
}

const ACTIVE_CLASS =
  'sidebar-item-active flex items-center gap-3 px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors'
const IDLE_CLASS =
  'flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors'
const DISABLED_CLASS =
  'flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-400 dark:text-slate-600 rounded-lg cursor-not-allowed'

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2)
  return parts.map((part) => part.charAt(0).toUpperCase()).join('') || 'SS'
}

export function AppShell() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const meta = PAGE_META[location.pathname] ?? {
    title: 'SmartStock ERP',
    subtitle: 'Inventory and order management',
  }

  const name = displayName(user)
  const avatarSeed = encodeURIComponent(user?.email ?? 'SmartStock')

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex transition-colors duration-300">
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-gray-100 dark:border-slate-800 flex flex-col fixed h-full z-40">
        <div className="p-6">
          <div className="flex items-center gap-2.5">
            <div className="bg-[#4F46E5] w-8 h-8 rounded-lg flex items-center justify-center shadow-indigo-100 shadow-lg">
              <Icon icon="lucide:layers" className="text-white text-xl" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">SmartStock</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
          <p className="px-2 mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
            Main Menu
          </p>

          {MAIN_NAV.map((item) =>
            item.to ? (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) => (isActive ? ACTIVE_CLASS : IDLE_CLASS)}
              >
                <Icon icon={item.icon} className="text-lg" />
                {item.label}
              </NavLink>
            ) : (
              <span key={item.label} className={DISABLED_CLASS} title="Coming soon">
                <Icon icon={item.icon} className="text-lg" />
                {item.label}
              </span>
            ),
          )}

          <div className="pt-6">
            <p className="px-2 mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
              Administration
            </p>

            {ADMIN_NAV.map((item) =>
              item.to ? (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) => (isActive ? ACTIVE_CLASS : IDLE_CLASS)}
                >
                  <Icon icon={item.icon} className="text-lg" />
                  {item.label}
                </NavLink>
              ) : (
                <span key={item.label} className={DISABLED_CLASS} title="Coming soon">
                  <Icon icon={item.icon} className="text-lg" />
                  {item.label}
                </span>
              ),
            )}
          </div>
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-slate-800">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-gray-50 dark:bg-slate-800/50">
            <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
              {initials(name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-900 dark:text-slate-100 truncate">{name}</p>
              <p className="text-[10px] text-gray-500 dark:text-slate-500 truncate uppercase tracking-tighter">
                {roleLabel(user?.role)}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="text-gray-400 dark:text-slate-500 hover:text-red-500 transition-colors"
              title="Log out"
            >
              <Icon icon="lucide:log-out" className="text-lg" />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 ml-64 min-w-0 min-h-screen relative">
        <header className="h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 sticky top-0 z-30">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{meta.title}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{meta.subtitle}</p>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-full p-1">
              <button
                type="button"
                onClick={() => document.documentElement.classList.remove('dark')}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-transparent text-indigo-600 dark:text-slate-400 shadow-sm transition-colors"
                title="Light mode"
              >
                <Icon icon="lucide:sun" className="text-lg" />
              </button>
              <button
                type="button"
                onClick={() => document.documentElement.classList.add('dark')}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-transparent dark:bg-slate-700 text-slate-400 dark:text-white transition-colors"
                title="Dark mode"
              >
                <Icon icon="lucide:moon" className="text-lg" />
              </button>
            </div>

            <button
              type="button"
              className="p-2 text-slate-400 hover:text-primary relative transition-colors"
              title="Notifications"
            >
              <Icon icon="lucide:bell" className="text-2xl" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900" />
            </button>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden md:block">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{name}</p>
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest">
                  {roleLabel(user?.role)}
                </p>
              </div>
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`}
                alt="User avatar"
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50"
              />
            </div>
          </div>
        </header>

        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
