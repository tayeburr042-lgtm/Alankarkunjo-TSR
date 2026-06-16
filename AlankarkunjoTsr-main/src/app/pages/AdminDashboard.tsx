import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Package, Users, ShoppingBag, TrendingUp, Eye, Edit, Trash2, Plus } from 'lucide-react';
import { products } from '../data/products';

const salesData = [
  { month: 'জানু', sales: 45000, orders: 85 },
  { month: 'ফেব্রু', sales: 52000, orders: 96 },
  { month: 'মার্চ', sales: 78000, orders: 142 },
  { month: 'এপ্রি', sales: 65000, orders: 118 },
  { month: 'মে', sales: 89000, orders: 165 },
  { month: 'জুন', sales: 95000, orders: 178 },
];

const categoryData = [
  { name: 'হ্যান্ডমেড', value: 35, color: '#B76E79' },
  { name: 'ব্রাইডাল', value: 25, color: '#D4956A' },
  { name: 'পাথর', value: 20, color: '#9C6E63' },
  { name: 'কাঁচ', value: 12, color: '#FFB5C8' },
  { name: 'অন্যান্য', value: 8, color: '#F5E8E0' },
];

const dummyOrders = [
  { id: 'ORD-001', customer: 'সুমাইয়া আক্তার', date: '১৫ মার্চ', amount: 1700, status: 'ডেলিভারড', product: 'রয়েল গোল্ড চুড়ি সেট' },
  { id: 'ORD-002', customer: 'ফারহানা বেগম', date: '১৪ মার্চ', amount: 2900, status: 'শিপড', product: 'ব্রাইডাল ডায়মন্ড চুড়ি' },
  { id: 'ORD-003', customer: 'রাহেলা খানম', date: '১৩ মার্চ', amount: 680, status: 'প্রক্রিয়াধীন', product: 'মুক্তার পার্ল চুড়ি' },
  { id: 'ORD-004', customer: 'নাজনীন সুলতানা', date: '১৩ মার্চ', amount: 250, status: 'অপেক্ষায়', product: 'লাল কাঁচের চুড়ি' },
  { id: 'ORD-005', customer: 'মিম আক্তার', date: '১২ মার্চ', amount: 1840, status: 'ডেলিভারড', product: 'রোজ গোল্ড স্টোন চুড়ি' },
  { id: 'ORD-006', customer: 'শামীমা নাসরিন', date: '১২ মার্চ', amount: 2200, status: 'বাতিল', product: 'ঈদ স্পেশাল গোল্ডেন সেট' },
];

const STATUS_COLORS: Record<string, string> = {
  'অপেক্ষায়': 'bg-yellow-100 text-yellow-700',
  'প্রক্রিয়াধীন': 'bg-blue-100 text-blue-700',
  'শিপড': 'bg-purple-100 text-purple-700',
  'ডেলিভারড': 'bg-green-100 text-green-700',
  'বাতিল': 'bg-red-100 text-red-700',
};

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'customers'>('overview');
  const [adminPassword, setAdminPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#FFF8F3] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#B76E79]/10 w-full max-w-sm text-center">
          <div className="w-14 h-14 bg-[#FFE4EC] rounded-full flex items-center justify-center mx-auto mb-4">
            <Package size={24} className="text-[#B76E79]" />
          </div>
          <h2 className="text-[#3D1F0F] font-bold mb-1">এডমিন প্যানেল</h2>
          <p className="text-[#9C6E63] text-sm mb-5">পাসওয়ার্ড দিয়ে প্রবেশ করুন</p>
          <input
            type="password"
            value={adminPassword}
            onChange={e => setAdminPassword(e.target.value)}
            placeholder="এডমিন পাসওয়ার্ড (admin123)"
            className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79] mb-3"
          />
          <button
            onClick={() => { if (adminPassword === 'admin123') setAuthenticated(true); }}
            className="w-full bg-[#B76E79] text-white py-3 rounded-full text-sm font-medium hover:bg-[#a05d6a] transition-colors"
          >
            প্রবেশ করুন
          </button>
          <p className="text-[#9C6E63] text-xs mt-3">পাসওয়ার্ড: admin123</p>
        </div>
      </div>
    );
  }

  const stats = [
    { icon: ShoppingBag, label: 'মোট বিক্রয়', value: '৳৪,২৪,০০০', change: '+১২%', positive: true },
    { icon: Package, label: 'মোট অর্ডার', value: '৭৮৪', change: '+৮%', positive: true },
    { icon: Users, label: 'মোট গ্রাহক', value: '১,২৩৫', change: '+১৫%', positive: true },
    { icon: TrendingUp, label: 'এই মাসে', value: '৳৯৫,০০০', change: '+২৩%', positive: true },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#B76E79] to-[#D4956A] py-6 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-white font-bold" style={{ fontSize: '1.3rem' }}>এডমিন ড্যাশবোর্ড</h1>
            <p className="text-white/80 text-sm">অলংকার কুঞ্জ - TSR</p>
          </div>
          <button onClick={() => setAuthenticated(false)}
            className="bg-white/20 text-white px-4 py-2 rounded-full text-sm hover:bg-white/30 transition-colors">
            লগআউট
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {[
            { key: 'overview', label: 'ওভারভিউ' },
            { key: 'orders', label: 'অর্ডার' },
            { key: 'products', label: 'পণ্য' },
            { key: 'customers', label: 'গ্রাহক' },
          ].map(({ key, label }) => (
            <button key={key}
              onClick={() => setActiveTab(key as typeof activeTab)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === key ? 'bg-[#B76E79] text-white' : 'bg-white text-[#3D1F0F] border border-[#B76E79]/20 hover:bg-[#FFE4EC]'
              }`}>
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {stats.map(({ icon: Icon, label, value, change, positive }) => (
                <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10">
                  <div className="flex justify-between items-start mb-3">
                    <div className="w-10 h-10 bg-[#FFE4EC] rounded-xl flex items-center justify-center">
                      <Icon size={18} className="text-[#B76E79]" />
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${positive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {change}
                    </span>
                  </div>
                  <p className="text-[#3D1F0F] font-bold" style={{ fontSize: '1.3rem' }}>{value}</p>
                  <p className="text-[#9C6E63] text-xs">{label}</p>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10">
                <h3 className="text-[#3D1F0F] font-semibold mb-4">মাসিক বিক্রয় (টাকায়)</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F5E8E0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9C6E63' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#9C6E63' }} />
                    <Tooltip formatter={(v: number) => [`৳${v.toLocaleString()}`, 'বিক্রয়']} />
                    <Bar dataKey="sales" fill="#B76E79" radius={[6,6,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10">
                <h3 className="text-[#3D1F0F] font-semibold mb-4">ক্যাটাগরি বিক্রয়</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                      {categoryData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: number) => [`${v}%`, 'শতাংশ']} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-1 mt-2">
                  {categoryData.map(c => (
                    <div key={c.name} className="flex items-center gap-2 text-xs">
                      <div className="w-3 h-3 rounded-full" style={{ background: c.color }} />
                      <span className="text-[#9C6E63]">{c.name}</span>
                      <span className="ml-auto text-[#3D1F0F] font-medium">{c.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10">
              <h3 className="text-[#3D1F0F] font-semibold mb-4">অর্ডার ট্রেন্ড</h3>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F5E8E0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9C6E63' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#9C6E63' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="orders" stroke="#D4956A" strokeWidth={2} dot={{ fill: '#D4956A' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === 'orders' && (
          <div className="bg-white rounded-2xl shadow-sm border border-[#B76E79]/10 overflow-hidden">
            <div className="p-5 border-b border-[#B76E79]/10">
              <h3 className="text-[#3D1F0F] font-semibold">সাম্প্রতিক অর্ডার</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#FFF8F3]">
                  <tr>
                    {['অর্ডার আইডি', 'গ্রাহক', 'পণ্য', 'তারিখ', 'মোট', 'স্ট্যাটাস', 'অ্যাকশন'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-[#9C6E63] text-xs font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dummyOrders.map((order, i) => (
                    <tr key={order.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FFF8F3]'}>
                      <td className="px-4 py-3 text-sm font-medium text-[#B76E79]">{order.id}</td>
                      <td className="px-4 py-3 text-sm text-[#3D1F0F]">{order.customer}</td>
                      <td className="px-4 py-3 text-xs text-[#9C6E63] max-w-[150px] truncate">{order.product}</td>
                      <td className="px-4 py-3 text-xs text-[#9C6E63]">{order.date}</td>
                      <td className="px-4 py-3 text-sm font-medium text-[#3D1F0F]">৳{order.amount.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full ${STATUS_COLORS[order.status]}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button className="p-1.5 text-[#B76E79] hover:bg-[#FFE4EC] rounded-lg transition-colors">
                            <Eye size={14} />
                          </button>
                          <button className="p-1.5 text-[#9C6E63] hover:bg-[#FFF0F5] rounded-lg transition-colors">
                            <Edit size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[#3D1F0F] font-semibold">পণ্য তালিকা ({products.length}টি)</h3>
              <button className="flex items-center gap-2 bg-[#B76E79] text-white px-5 py-2.5 rounded-full text-sm hover:bg-[#a05d6a] transition-colors">
                <Plus size={16} /> নতুন পণ্য
              </button>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-[#B76E79]/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#FFF8F3]">
                    <tr>
                      {['পণ্য', 'ক্যাটাগরি', 'দাম', 'স্টক', 'রেটিং', 'অ্যাকশন'].map(h => (
                        <th key={h} className="text-left px-4 py-3 text-[#9C6E63] text-xs font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p, i) => (
                      <tr key={p.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FFF8F3]'}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                            <span className="text-sm text-[#3D1F0F] max-w-[150px] truncate">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-[#9C6E63]">{p.category}</td>
                        <td className="px-4 py-3 text-sm font-medium text-[#B76E79]">৳{p.price.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded-full ${p.stock <= 5 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                            {p.stock}টি
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-[#D4956A]">⭐ {p.rating}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button className="p-1.5 text-[#B76E79] hover:bg-[#FFE4EC] rounded-lg"><Eye size={14} /></button>
                            <button className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit size={14} /></button>
                            <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="bg-white rounded-2xl shadow-sm border border-[#B76E79]/10 overflow-hidden">
            <div className="p-5 border-b border-[#B76E79]/10">
              <h3 className="text-[#3D1F0F] font-semibold">গ্রাহক তালিকা</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#FFF8F3]">
                  <tr>
                    {['নাম', 'ইমেইল', 'মোবাইল', 'মোট অর্ডার', 'অ্যাকশন'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-[#9C6E63] text-xs font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'সুমাইয়া আক্তার', email: 'sumaiya@example.com', phone: '01712345678', orders: 5 },
                    { name: 'ফারহানা বেগম', email: 'farhana@example.com', phone: '01887654321', orders: 3 },
                    { name: 'রাহেলা খানম', email: 'rahela@example.com', phone: '01612345678', orders: 8 },
                    { name: 'নাজনীন সুলতানা', email: 'nazneen@example.com', phone: '01512345678', orders: 2 },
                    { name: 'মিম আক্তার', email: 'mim@example.com', phone: '01745678901', orders: 11 },
                  ].map((c, i) => (
                    <tr key={c.email} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FFF8F3]'}>
                      <td className="px-4 py-3 text-sm font-medium text-[#3D1F0F]">{c.name}</td>
                      <td className="px-4 py-3 text-sm text-[#9C6E63]">{c.email}</td>
                      <td className="px-4 py-3 text-sm text-[#9C6E63]">{c.phone}</td>
                      <td className="px-4 py-3 text-sm font-medium text-[#B76E79]">{c.orders}টি</td>
                      <td className="px-4 py-3">
                        <button className="p-1.5 text-[#B76E79] hover:bg-[#FFE4EC] rounded-lg"><Eye size={14} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
