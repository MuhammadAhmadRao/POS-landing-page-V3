import React, { useState } from 'react';
import Logo from '../components/Logo';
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
  Calendar,
  Layers,
  ArrowLeft,
  LayoutDashboard,
  Building,
  Key,
  Shield,
  Bookmark,
  FileText,
  Settings,
  Printer,
  ChevronRight,
  ExternalLink,
  Sliders,
  DollarSign,
  Menu,
  X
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

export default function DashboardDemoPage({ onNavigate }) {
  const [selectedBranch, setSelectedBranch] = useState("All Authorized Branches");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeModule, setActiveModule] = useState('Dashboard');

  const selectModule = (name) => {
    setActiveModule(name);
    setMobileSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col font-sans">
      
      {/* Top Utility Nav to Return to Landing */}
      <div className="bg-[#050810] text-white px-3 sm:px-4 py-2 flex items-center justify-between text-xs border-b border-slate-800 gap-2">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 rounded-lg font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="sm:hidden">Back</span>
            <span className="hidden sm:inline">Return to Landing Page</span>
          </button>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="text-emerald-400 font-medium hidden sm:inline flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Interactive POS Sandbox Mode (Live Data Match)
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigate('signup')}
            className="px-2.5 sm:px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white rounded-lg font-bold transition-colors"
          >
            <span className="sm:hidden">Start Free</span>
            <span className="hidden sm:inline">Create My Store Account Free</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Mobile Sidebar Backdrop */}
        {mobileSidebarOpen && (
          <div
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-30 lg:hidden"
          />
        )}

        {/* Left Dark Sidebar (slide-over drawer on mobile, persistent on lg+) */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 transform transition-all duration-300 lg:static lg:translate-x-0 ${
            mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } ${sidebarCollapsed ? 'lg:w-16 w-64' : 'w-64'} bg-[#0b1120] border-r border-slate-800/80 text-slate-300 flex flex-col shrink-0 select-none`}
        >
          
          {/* Logo & Toggle Header */}
          <div className="h-14 sm:h-16 px-4 flex items-center justify-between border-b border-slate-800/80">
            {!sidebarCollapsed && (
              <div onClick={() => onNavigate('landing')} className="cursor-pointer">
                <Logo theme="light" size="sm" showBadge={true} />
              </div>
            )}
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors lg:hidden"
              title="Close Sidebar"
            >
              <X className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden lg:block p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors mx-auto"
              title="Toggle Sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto py-4 px-2 space-y-6 text-xs">
            
            {/* Top Primary */}
            <div className="space-y-1">
              <button 
                onClick={() => selectModule('Dashboard')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold transition-colors ${
                  activeModule === 'Dashboard' 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Dashboard</span>}
              </button>
            </div>

            {/* Section: Business Management */}
            <div>
              {!sidebarCollapsed && (
                <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Business Management
                </div>
              )}
              <div className="space-y-0.5">
                {[
                  { name: 'Branches', icon: Building },
                  { name: 'Users', icon: Users },
                  { name: 'Roles & Permissions', icon: Shield }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => selectModule(item.name)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${
                      activeModule === item.name 
                        ? 'bg-slate-800 text-white' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <item.icon className="w-4 h-4 shrink-0 text-slate-400" />
                    {!sidebarCollapsed && <span>{item.name}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Section: POS Modules */}
            <div>
              {!sidebarCollapsed && (
                <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  POS Modules
                </div>
              )}
              <div className="space-y-0.5">
                {[
                  { name: 'Products', icon: Package, sub: ['Categories', 'Brands & Units'] },
                  { name: 'Inventory', icon: Boxes, sub: ['Stock Audit', 'Stock Adjustment', 'Stock Transfer', 'Low Stock Alerts'] },
                  { name: 'Sales', icon: ShoppingCart },
                  { name: 'Purchases', icon: Truck },
                  { name: 'Customers', icon: Users },
                  { name: 'Finance', icon: DollarSign },
                  { name: 'Reports', icon: BarChart3 },
                  { name: 'Audit Log', icon: FileText }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <button
                      onClick={() => selectModule(item.name)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg font-medium transition-colors ${
                        activeModule === item.name 
                          ? 'bg-slate-800 text-white' 
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-4 h-4 shrink-0 text-slate-400" />
                        {!sidebarCollapsed && <span>{item.name}</span>}
                      </div>
                      {!sidebarCollapsed && item.sub && (
                        <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                      )}
                    </button>
                    {!sidebarCollapsed && item.sub && activeModule === item.name && (
                      <div className="pl-9 pr-2 py-1 space-y-1">
                        {item.sub.map((s, si) => (
                          <div key={si} className="text-[11px] text-slate-400 hover:text-white py-1 cursor-pointer">
                            {s}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Section: Settings */}
            <div>
              {!sidebarCollapsed && (
                <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Settings
                </div>
              )}
              <div className="space-y-0.5">
                {[
                  { name: 'Settings', icon: Settings },
                  { name: 'Receipts', icon: Bookmark },
                  { name: 'Hardware & Printing', icon: Printer }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => selectModule(item.name)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${
                      activeModule === item.name 
                        ? 'bg-slate-800 text-white' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <item.icon className="w-4 h-4 shrink-0 text-slate-400" />
                    {!sidebarCollapsed && <span>{item.name}</span>}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Footer of Sidebar */}
          {!sidebarCollapsed && (
            <div className="p-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Display a menu</span>
              <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">workspace</span>
            </div>
          )}

        </aside>

        {/* Right Application Body */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-[#070b14]">
          
          {/* Main Top Header */}
          <header className="bg-[#0b1120] border-b border-slate-800 px-3 sm:px-6 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            
            {/* Left Header Controls */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden p-1.5 text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-lg shrink-0"
                title="Open Menu"
              >
                <Menu className="w-4 h-4" />
              </button>

              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 rounded-lg text-xs font-bold text-slate-100 border border-slate-800">
                <Building className="w-3.5 h-3.5 text-cyan-400" />
                <span>{REAL_DASHBOARD_DATA.storeName}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </div>

              <div className="relative min-w-0">
                <select 
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="appearance-none bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-[11px] sm:text-xs font-semibold rounded-lg px-2.5 sm:px-3 py-1.5 pr-6 sm:pr-7 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500 max-w-[165px] sm:max-w-none truncate"
                >
                  {REAL_DASHBOARD_DATA.branches.map((b, i) => (
                    <option key={i} value={b}>{b}</option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-md mx-4 hidden md:block">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search anything..." 
                  className="w-full pl-8 pr-4 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </div>
            </div>

            {/* Notifications & User */}
            <div className="flex items-center gap-3">
              <button className="p-2 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-lg relative">
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 bg-cyan-400 rounded-full absolute top-1.5 right-1.5" />
              </button>

              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-white font-bold text-xs flex items-center justify-center">
                  DU
                </div>
                <div className="text-left leading-tight hidden sm:block">
                  <div className="text-xs font-bold text-white">{REAL_DASHBOARD_DATA.ownerName}</div>
                  <div className="text-[10px] font-bold text-cyan-400 uppercase">{REAL_DASHBOARD_DATA.role}</div>
                </div>
              </div>
            </div>

          </header>

          {/* Subheader & Date Controls */}
          <div className="bg-[#0b1120]/60 px-3 sm:px-6 py-3 sm:py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div>
              <h1 className="text-lg sm:text-2xl font-black text-white">Dashboard</h1>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 line-clamp-1">
                Welcome back, {REAL_DASHBOARD_DATA.ownerName}!
                <span className="hidden sm:inline"> Here&apos;s what&apos;s happening with your business today.</span>
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs flex-wrap">
              <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-2.5 sm:px-3 py-1.5 rounded-lg text-slate-300 font-medium">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span className="sm:hidden">01–22 Nov 2026</span>
                <span className="hidden sm:inline">Dashboard period: 01/11/2026 to 22/11/2026</span>
              </div>

              <div className="hidden sm:block bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-slate-300 font-medium">
                {selectedBranch}
              </div>

              <button className="px-3 sm:px-4 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-bold rounded-lg shadow-xs transition-colors">
                Apply
              </button>
              <button className="px-2.5 sm:px-3 py-1.5 bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-200 font-semibold rounded-lg flex items-center gap-1">
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>

          {/* Metric Cards Grid */}
          <main className="p-3 sm:p-6 space-y-4 sm:space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
              {REAL_DASHBOARD_DATA.metrics.map((metric) => {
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
                  teal: 'bg-teal-500/15 text-teal-400 border-teal-500/25',
                }[metric.color] || 'bg-slate-800 text-slate-300 border-slate-700';

                return (
                  <div 
                    key={metric.id}
                    className="bg-slate-900/90 p-3 sm:p-4 rounded-xl border border-slate-800 shadow-xs hover:border-slate-700 transition-colors flex items-start gap-2.5 sm:gap-3.5"
                  >
                    <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl shrink-0 border ${colorStyles}`}>
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] sm:text-xs font-semibold text-slate-400 truncate">{metric.title}</span>
                        {metric.alert && (
                          <span className="px-1.5 py-0.2 text-[8px] sm:text-[9px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded shrink-0">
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

            {/* Visual Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Sales Trend */}
              <div className="lg:col-span-6 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white">Sales Trend</h3>
                    <p className="text-xs text-slate-400">Net sales and paid order count for the selected period</p>
                  </div>
                  <span className="text-xs font-bold text-cyan-300 bg-cyan-500/15 border border-cyan-500/25 px-2 py-0.5 rounded">Daily</span>
                </div>

                {/* SVG Line & Bar Combined Chart */}
                <div className="h-48 pt-6 border-b border-slate-800 flex items-end justify-between gap-3 px-2">
                  {[
                    { label: '01 Nov', val: 20, orders: 2 },
                    { label: '05 Nov', val: 30, orders: 3 },
                    { label: '09 Nov', val: 24, orders: 2 },
                    { label: '13 Nov', val: 15, orders: 1 },
                    { label: '17 Nov', val: 82, orders: 8, high: true },
                    { label: '21 Nov', val: 95, orders: 11, peak: true },
                  ].map((pt, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-2 group">
                      <span className="text-[10px] font-mono text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        {pt.orders} orders
                      </span>
                      <div 
                        className={`w-full max-w-[32px] rounded-t-md transition-all ${
                          pt.peak ? 'bg-gradient-to-t from-blue-500 to-cyan-400' : 'bg-slate-700 group-hover:bg-blue-500'
                        }`}
                        style={{ height: `${pt.val}%` }}
                      />
                      <span className="text-[10px] text-slate-400 font-medium">{pt.label}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 pt-3">
                  <span>Hover or focus a sales bar to inspect its values.</span>
                  <span className="font-bold text-white">Total Net: Rs. 3,337,864.68</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="lg:col-span-3 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white">Payment Methods</h3>
                  <p className="text-xs text-slate-400">Rs. 3,339,757.68 Net Sales</p>

                  <div className="flex flex-col items-center my-4">
                    <div className="w-28 h-28 rounded-full border-8 border-cyan-400 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-[10px] text-slate-400 font-bold uppercase">Cash</div>
                        <div className="text-xs font-black text-white">99.8%</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    {REAL_DASHBOARD_DATA.paymentBreakdown.map((pm, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-slate-300">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: pm.color }} />
                          {pm.method}
                        </span>
                        <span className="font-bold text-white">{pm.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sales by Category */}
              <div className="lg:col-span-3 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-bold text-white">Sales by Category</h3>
                    <span className="text-xs text-cyan-400 font-semibold cursor-pointer">View All</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-4">Net revenue contribution</p>

                  <div className="space-y-3.5">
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
                  <span className="text-slate-400">Stock Levels:</span>
                  <span className="font-extrabold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded">
                    480 In Stock (94.2%)
                  </span>
                </div>
              </div>

            </div>

            {/* Recent Activities Feed */}
            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-white">Recent Activities &amp; Transactions</h3>
                <span className="text-xs text-cyan-400 font-semibold cursor-pointer">View All Transactions</span>
              </div>

              <div className="divide-y divide-slate-800 text-xs">
                {REAL_DASHBOARD_DATA.recentActivities.map((act, i) => (
                  <div key={i} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-500 font-mono">{act.time}</span>
                      <span className="font-bold text-white">{act.activity}</span>
                      <span className="text-slate-300">{act.details}</span>
                    </div>
                    <span className="px-2 py-0.5 bg-slate-800 text-slate-300 border border-slate-700 font-semibold rounded text-[11px]">
                      {act.branch}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </main>

        </div>

      </div>

    </div>
  );
}

