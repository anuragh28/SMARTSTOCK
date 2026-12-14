import { Icon } from '@iconify/react'

type ChartBar = {
  day: string
  height: string
  gradient?: boolean
}

const chartBars: ChartBar[] = [
  { day: 'Mon', height: '40%', gradient: true },
  { day: 'Tue', height: '65%' },
  { day: 'Wed', height: '55%' },
  { day: 'Thu', height: '90%' },
  { day: 'Fri', height: '75%' },
  { day: 'Sat', height: '30%' },
  { day: 'Sun', height: '45%' },
]

const stockLegend = [
  { color: 'bg-[#fbbf24]', label: 'Electronics', value: '40%' },
  { color: 'bg-[#f59e0b]', label: 'Furniture', value: '30%' },
  { color: 'bg-[#059669]', label: 'Clothing', value: '20%' },
  { color: 'bg-gray-200', label: 'Others', value: '10%' },
]

type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock'

type Product = {
  name: string
  category: string
  price: string
  sold: string
  status: StockStatus
  revenue: string
}

const products: Product[] = [
  {
    name: 'iPhone 15 Pro Max',
    category: 'Electronics',
    price: '$1,199.00',
    sold: '245',
    status: 'In Stock',
    revenue: '$293,755',
  },
  {
    name: 'Ergonomic Desk Chair',
    category: 'Furniture',
    price: '$349.00',
    sold: '180',
    status: 'Low Stock',
    revenue: '$62,820',
  },
  {
    name: 'Premium Wireless Buds',
    category: 'Electronics',
    price: '$199.00',
    sold: '310',
    status: 'In Stock',
    revenue: '$61,690',
  },
  {
    name: 'Minimalist Floor Lamp',
    category: 'Furniture',
    price: '$89.00',
    sold: '450',
    status: 'Out of Stock',
    revenue: '$40,050',
  },
]

const statusClasses: Record<StockStatus, string> = {
  'In Stock':
    'px-2 py-1 bg-green-50 text-[#059669] rounded-lg text-[10px] font-bold uppercase tracking-wider',
  'Low Stock':
    'px-2 py-1 bg-orange-50 text-[#f59e0b] rounded-lg text-[10px] font-bold uppercase tracking-wider',
  'Out of Stock':
    'px-2 py-1 bg-red-50 text-red-500 rounded-lg text-[10px] font-bold uppercase tracking-wider',
}

export default function ReportsPage() {
  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-end gap-3 mb-8">
        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-4 py-2 flex items-center gap-3 text-sm text-gray-600 dark:text-slate-400 card-shadow">
          <Icon icon="lucide:calendar" className="text-lg text-gray-400" />
          <span>Oct 1, 2023 - Oct 31, 2023</span>
          <Icon icon="lucide:chevron-down" className="text-gray-400" />
        </div>
        <button
          type="button"
          className="bg-[#4F46E5] text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-[#4338CA] transition-all card-shadow"
        >
          <Icon icon="lucide:download" className="text-lg" />
          Export Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] border border-gray-100 dark:border-slate-800 card-shadow transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Icon icon="lucide:dollar-sign" className="text-xl" />
            </div>
            <span className="text-[#10B981] text-xs font-bold bg-green-50 dark:bg-emerald-500/10 px-2 py-1 rounded-lg">
              +12.5%
            </span>
          </div>
          <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            Total Revenue
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">
            $128,430.00
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] border border-gray-100 dark:border-slate-800 card-shadow transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
              <Icon icon="lucide:shopping-cart" className="text-xl" />
            </div>
            <span className="text-[#10B981] text-xs font-bold bg-green-50 dark:bg-emerald-500/10 px-2 py-1 rounded-lg">
              +8.2%
            </span>
          </div>
          <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            Total Orders
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            1,420
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] border border-gray-100 dark:border-slate-800 card-shadow transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
              <Icon icon="lucide:layers" className="text-xl" />
            </div>
            <span className="text-[#EF4444] text-xs font-bold bg-red-50 dark:bg-rose-500/10 px-2 py-1 rounded-lg">
              -2.4%
            </span>
          </div>
          <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            Inventory Value
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            $452,100.00
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] border border-gray-100 dark:border-slate-800 card-shadow transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center">
              <Icon icon="lucide:trending-up" className="text-xl" />
            </div>
            <span className="text-[#10B981] text-xs font-bold bg-green-50 dark:bg-emerald-500/10 px-2 py-1 rounded-lg">
              +14%
            </span>
          </div>
          <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            Avg. Margin
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            34.2%
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-[24px] border border-gray-100 dark:border-slate-800 card-shadow">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white dark:text-white">
                Sales Trend
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Revenue performance over the last 30 days
              </p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                Day
              </button>
              <button className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#4F46E5] text-white shadow-sm hover:bg-[#4338CA]">
                Week
              </button>
              <button className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                Month
              </button>
            </div>
          </div>
          <div className="relative h-64 flex items-end justify-between gap-2 px-2">
            <div className="absolute inset-0 flex flex-col justify-between py-1">
              <div className="w-full border-t border-slate-100 dark:border-slate-800 h-0"></div>
              <div className="w-full border-t border-slate-100 dark:border-slate-800 h-0"></div>
              <div className="w-full border-t border-slate-100 dark:border-slate-800 h-0"></div>
              <div className="w-full border-t border-slate-100 dark:border-slate-800 h-0"></div>
            </div>
            {chartBars.map((bar) => (
              <div
                key={bar.day}
                className="flex-1 flex flex-col items-center gap-2 group"
              >
                <div className="w-full max-w-[32px] bg-[#4F46E5]/10 rounded-t-lg relative flex items-end overflow-hidden h-full">
                  <div
                    className={
                      bar.gradient
                        ? 'w-full bg-gradient-to-t from-[#4F46E5] to-[#6366F1] rounded-t-lg chart-bar'
                        : 'w-full bg-[#fbbf24] rounded-t-lg chart-bar'
                    }
                    style={{ height: bar.height }}
                  ></div>
                </div>
                <span className="text-[10px] text-gray-400 font-medium">
                  {bar.day}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[24px] border border-gray-100 dark:border-slate-800 card-shadow">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white dark:text-white mb-2">
            Stock Composition
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
            Inventory distribution by category
          </p>
          <div className="flex flex-col items-center">
            <div className="relative w-48 h-48 mb-8">
              <svg
                viewBox="0 0 36 36"
                className="w-full h-full transform -rotate-90"
              >
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#4F46E5"
                  strokeWidth="4"
                  strokeDasharray="40, 100"
                ></path>
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="4"
                  strokeDasharray="30, 100"
                  strokeDashoffset="-40"
                ></path>
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="4"
                  strokeDasharray="20, 100"
                  strokeDashoffset="-70"
                ></path>
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="4"
                  strokeDasharray="10, 100"
                  strokeDashoffset="-90"
                ></path>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-slate-900 dark:text-white">
                  2,450
                </span>
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">
                  SKUs
                </span>
              </div>
            </div>
            <div className="w-full grid grid-cols-2 gap-4">
              {stockLegend.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded ${item.color}`}></div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-gray-700">
                      {item.label}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      {item.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white dark:bg-slate-900 rounded-[24px] border border-gray-100 dark:border-slate-800 card-shadow overflow-hidden">
        <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white dark:text-white">
            Top Performing Products
          </h3>
          <a
            href="#products"
            className="text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA] transition-colors"
          >
            View All
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F3F4F6] dark:bg-slate-800 text-slate-400 dark:text-slate-500 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="px-8 py-4">Product Name</th>
                <th className="px-8 py-4">Category</th>
                <th className="px-8 py-4">Price</th>
                <th className="px-8 py-4">Sold</th>
                <th className="px-8 py-4">Stock Status</th>
                <th className="px-8 py-4">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm text-gray-600">
              {products.map((product) => (
                <tr
                  key={product.name}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="px-8 py-4 font-medium text-slate-900 dark:text-white">
                    {product.name}
                  </td>
                  <td className="px-8 py-4">{product.category}</td>
                  <td className="px-8 py-4">{product.price}</td>
                  <td className="px-8 py-4">{product.sold}</td>
                  <td className="px-8 py-4">
                    <span className={statusClasses[product.status]}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-8 py-4 font-bold text-slate-900 dark:text-white">
                    {product.revenue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
