import React, { useState } from 'react';
import { REAL_DASHBOARD_DATA } from '../data/mockData';
import {
  Wallet,
  Truck,
  ShoppingCart,
  Users,
  RotateCcw,
  Package,
  Boxes,
  AlertTriangle,
  Ban,
  HandCoins,
  Percent,
  Tag,
  TrendingUp,
  BarChart3,
  CreditCard,
  Coins,
  ChevronDown,
  RefreshCw,
  Search,
  Bell,
  Maximize2,
  Calendar,
  ExternalLink,
  Store,
  Layers,
  ArrowUpRight
} from 'lucide-react';

const iconMap = {
  Wallet,
  Truck,
  ShoppingCart,
  Users,
  RotateCcw,
  Package,
  Boxes,
  AlertTriangle,
  Ban,
  HandCoins,
  Percent,
  Tag,
  TrendingUp,
  BarChart3,
  CreditCard,
  Coins
};

export default function LiveDashboardPreview({ onOpenFullDashboard }) {
  const [selectedBranch, setSelectedBranch] = useState('All Authorized Branches');
  const [activeTabFilter, setActiveTabFilter] = useState('all');

  const filteredMetrics = REAL_DASHBOARD_DATA.metrics.filter(m => {
    if (activeTabFilter === 'all') return true;
    return m.category === activeTabFilter;
  });

  return (
    <section id="dashboard-preview" className="py-12 sm:py-20 md:py-28 bg-[#070b14] text-white relative overflow-hidden scroll-mt-16">
      {/* Background Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/12 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-cyan-500/12 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Interactive Interface Preview
            </div>
            <h2 className="text-2xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Real-time control. <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
                Every rupee &amp; unit accounted for.
              </span>
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-300 max-w-2xl">
              Experience the actual ManageO dashboard. Switch branches, monitor gross &amp; net profit, and track Rs. 6.4M in stock value.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenFullDashboard}
              className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-cyan-50 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" />
              <span>Full Dashboard Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500" />
            </button>
          </div>
        </div>

        {/* The Dark Dashboard Application Window */}
        <div className="bg-[#0d1424] rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-800 overflow-hidden text-slate-100">
          {/* Top Bar of the POS System */}
          <div className="bg-slate-900/95 px-4 sm:px-6 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            {/* Left: Organization & Branch Select */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 rounded-lg text-xs font-bold text-slate-200 border border-slate-700">
                <Store className="w-3.5 h-3.5 text-cyan-400" />
                <span>{REAL_DASHBOARD_DATA.storeName}</span>
              </div>

              <div className="relative">
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="appearance-none bg-slate-950 hover:bg-slate-900 border border-slate-700 text-slate-200 text-xs font-semibold rounded-lg px-3 py-1.5 pr-7 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  {REAL_DASHBOARD_DATA.branches.map((b, i) => (
                    <option key={i} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Middle: Quick Search */}
            <div className="hidden md:flex items-center flex-1 max-w-sm mx-4">
              <div className="relative w-full">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  readOnly
                  placeholder="Search anything (SKUs, invoices, customers)..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-300 placeholder:text-slate-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Right: Notifications & Profile */}
            <div className="flex items-center gap-3">
              <button className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg relative">
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 bg-cyan-400 rounded-full absolute top-1.5 right-1.5" />
              </button>

              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-white font-bold text-xs flex items-center justify-center">
                  DU
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-bold text-white leading-tight">{REAL_DASHBOARD_DATA.ownerName}</div>
                  <div className="text-[10px] font-bold text-cyan-400 uppercase">{REAL_DASHBOARD_DATA.role}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Subheader Toolbar */}
          <div className="bg-slate-900/60 px-4 sm:px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-white">Dashboard</h3>
                <span className="px-2 py-0.5 text-[11px] font-bold bg-blue-500/20 text-cyan-300 border border-blue-500/30 rounded-md">
                  Retail Mode
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Welcome back, {REAL_DASHBOARD_DATA.ownerName}! Here&apos;s what&apos;s happening with your business today.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 text-xs flex-wrap">
              <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-700 px-3 py-1.5 rounded-lg text-slate-300 font-medium">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>01/11/2026 to 22/11/2026</span>
              </div>

              <button className="px-4 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold rounded-lg hover:from-blue-600 hover:to-cyan-500 transition-colors shadow-xs">
                Apply
              </button>
              <button className="p-1.5 bg-slate-950 border border-slate-700 rounded-lg hover:bg-slate-800 text-slate-300">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Metric Category Tabs */}
          <div className="px-4 sm:px-6 pt-4 pb-2 bg-[#0a101d] flex items-center gap-2 overflow-x-auto text-xs">
            <span className="text-slate-500 font-semibold uppercase tracking-wider text-[11px] mr-1">Views:</span>
            {[
              { id: 'all', label: 'All 17 Metrics' },
              { id: 'sales', label: 'Sales & Returns' },
              { id: 'inventory', label: 'Inventory & Stock' },
              { id: 'finance', label: 'Profits & Margins' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTabFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-colors whitespace-nowrap ${
                  activeTabFilter === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-xs'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Metric Cards Grid — 2 compact cols on mobile (top 6), full 17 on desktop */}
          <div className="p-3 sm:p-6 bg-[#0a101d] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
            {filteredMetrics.map((metric, idx) => {
              const Icon = iconMap[metric.icon] || Wallet;

              const colorStyles = {
                blue: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
                orange: 'bg-orange-500/15 text-orange-400 border-orange-500/25',
                emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
                green: 'bg-green-500/15 text-green-400 border-green-500/25',
                purple: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
                rose: 'bg-rose-500/15 text-rose-400 border-rose-500/25',
                amber: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
                cyan: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25',
                yellow: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/25',
                red: 'bg-red-500/15 text-red-400 border-red-500/25',
                sky: 'bg-sky-500/15 text-sky-400 border-sky-500/25',
                pink: 'bg-pink-500/15 text-pink-400 border-pink-500/25',
                indigo: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/25',
                teal: 'bg-teal-500/15 text-teal-400 border-teal-500/25'
              }[metric.color] || 'bg-slate-800 text-slate-300 border-slate-700';

              return (
                <div
                  key={metric.id}
                  className={`${idx >= 6 ? 'hidden sm:flex' : 'flex'} bg-slate-900/90 p-3 sm:p-4 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors items-start gap-2.5 sm:gap-3.5`}
                >
                  <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl shrink-0 border ${colorStyles}`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] sm:text-xs font-semibold text-slate-400 truncate">{metric.title}</span>
                      {metric.alert && (
                        <span className="hidden sm:inline-block px-1.5 py-0.2 text-[9px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded">
                          Alert
                        </span>
                      )}
                    </div>
                    <div className="text-sm sm:text-xl font-black text-white tracking-tight mt-0.5 truncate">
                      {metric.value}
                    </div>
                    <p className="hidden sm:block text-[11px] text-slate-500 mt-1 leading-tight line-clamp-1">
                      {metric.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Visual Insights Section (Sales Trends, Payment Methods Donut, Categories) */}
          <div className="p-4 sm:p-6 bg-[#070b14] border-t border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sales Trend Chart Preview */}
            <div className="lg:col-span-6 bg-slate-900/90 p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-sm font-bold text-white">Sales Trend &amp; Order Volume</h4>
                  <p className="text-xs text-slate-400">Net sales and paid order count for selected period</p>
                </div>
                <span className="text-xs font-bold text-cyan-300 bg-cyan-500/15 border border-cyan-500/25 px-2 py-0.5 rounded">
                  Daily View
                </span>
              </div>

              {/* Trend Chart Graphic Simulation */}
              <div className="h-44 flex items-end justify-between gap-2 pt-6 px-2 border-b border-slate-800">
                {[
                  { date: '01 Nov', height: '15%', orders: 2 },
                  { date: '05 Nov', height: '22%', orders: 3 },
                  { date: '09 Nov', height: '18%', orders: 2 },
                  { date: '13 Nov', height: '12%', orders: 1 },
                  { date: '17 Nov', height: '88%', orders: 8, highlight: true },
                  { date: '21 Nov', height: '94%', orders: 11, peak: true },
                  { date: 'Today', height: '35%', orders: 6 }
                ].map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group cursor-pointer">
                    <span className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      {bar.orders} ord
                    </span>
                    <div
                      className={`w-full max-w-[28px] rounded-t-md transition-all duration-300 ${
                        bar.peak ? 'bg-gradient-to-t from-blue-500 to-cyan-400' : 'bg-slate-700 group-hover:bg-blue-500'
                      }`}
                      style={{ height: bar.height }}
                    />
                    <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">{bar.date}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400 pt-3">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  Peak day sales: Rs. 1,480,200.00
                </span>
                <span className="font-semibold text-emerald-400">+22.4% vs prev period</span>
              </div>
            </div>

            {/* Payment Methods Donut */}
            <div className="lg:col-span-3 bg-slate-900/90 p-5 rounded-2xl border border-slate-800">
              <div className="mb-3">
                <h4 className="text-sm font-bold text-white">Payment Methods</h4>
                <p className="text-xs text-slate-400">Total Rs. 3,337,864.68</p>
              </div>

              {/* Donut Simulation */}
              <div className="flex flex-col items-center my-2">
                <div className="relative w-28 h-28 rounded-full border-8 border-cyan-400 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Cash</div>
                    <div className="text-xs font-black text-white">99.8%</div>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 text-xs">
                {REAL_DASHBOARD_DATA.paymentBreakdown.slice(0, 3).map((pm, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: pm.color }} />
                      {pm.method}
                    </span>
                    <span className="font-bold text-white">{pm.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sales by Category & Stock Gauge */}
            <div className="lg:col-span-3 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold text-white">Sales by Category</h4>
                <p className="text-xs text-slate-400 mb-4">Net revenue contribution</p>

                <div className="space-y-3">
                  {REAL_DASHBOARD_DATA.categoryBreakdown.map((cat, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-200">
                        <span>{cat.name}</span>
                        <span>{cat.share}</span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full ${cat.color} rounded-full`} style={{ width: cat.share }} />
                      </div>
                      <div className="text-[11px] text-slate-400">{cat.amount}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Stock Fulfillment Rate:</span>
                <span className="text-xs font-extrabold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded">
                  94.2% In Stock
                </span>
              </div>
            </div>
          </div>

          {/* Live Interactive Footer Callout */}
          <div className="bg-slate-900 text-white p-4 sm:p-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg text-white">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">Ready to test-drive all 17 modules?</div>
                <div className="text-xs text-slate-400">
                  Launch the full interactive dashboard with sample catalog, invoices &amp; branches.
                </div>
              </div>
            </div>

            <button
              onClick={onOpenFullDashboard}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors shadow-md"
            >
              <span>Launch Full Interactive App</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
