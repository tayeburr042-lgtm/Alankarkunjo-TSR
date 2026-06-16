import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import {
  LayoutDashboard, Package, Tag, ShoppingBag, Users, Image, Settings,
  Share2, CreditCard, Truck, FileText, HelpCircle, LogOut, Menu,
  Plus, Edit, Trash2, Eye, Check, ToggleLeft, ToggleRight, Upload,
  TrendingUp, ShoppingCart, Bell, Key, Home, BookOpen
} from 'lucide-react';
import { useAdmin, AdminProduct, AdminCategory, BannerSlide, AdminFAQItem, AdminOrder } from '../data/adminStore';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type Section =
  | 'dashboard' | 'products' | 'add-product' | 'categories'
  | 'orders' | 'customers' | 'banners' | 'homepage'
  | 'content' | 'faq' | 'social' | 'site-settings'
  | 'payment' | 'shipping' | 'media' | 'password' | 'help';

const NAV_ITEMS: { key: Section; label: string; icon: typeof LayoutDashboard; group: string }[] = [
  { key: 'dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard, group: 'main' },
  { key: 'products', label: 'পণ্য ব্যবস্থাপনা', icon: Package, group: 'store' },
  { key: 'categories', label: 'ক্যাটাগরি', icon: Tag, group: 'store' },
  { key: 'orders', label: 'অর্ডার', icon: ShoppingBag, group: 'store' },
  { key: 'customers', label: 'গ্রাহক', icon: Users, group: 'store' },
  { key: 'banners', label: 'ব্যানার স্লাইডার', icon: Image, group: 'design' },
  { key: 'homepage', label: 'হোমপেজ কন্ট্রোল', icon: Home, group: 'design' },
  { key: 'content', label: 'কনটেন্ট ম্যানেজমেন্ট', icon: FileText, group: 'design' },
  { key: 'faq', label: 'FAQ ম্যানেজমেন্ট', icon: BookOpen, group: 'design' },
  { key: 'social', label: 'সোশ্যাল মিডিয়া', icon: Share2, group: 'settings' },
  { key: 'site-settings', label: 'ওয়েবসাইট সেটিংস', icon: Settings, group: 'settings' },
  { key: 'payment', label: 'পেমেন্ট সেটিংস', icon: CreditCard, group: 'settings' },
  { key: 'shipping', label: 'শিপিং সেটিংস', icon: Truck, group: 'settings' },
  { key: 'media', label: 'মিডিয়া লাইব্রেরি', icon: Image, group: 'settings' },
  { key: 'password', label: 'পাসওয়ার্ড পরিবর্তন', icon: Key, group: 'account' },
  { key: 'help', label: 'সাহায্য গাইড', icon: HelpCircle, group: 'account' },
];

const GROUPS = [
  { key: 'main', label: 'মূল' },
  { key: 'store', label: 'স্টোর' },
  { key: 'design', label: 'ডিজাইন ও কনটেন্ট' },
  { key: 'settings', label: 'সেটিংস' },
  { key: 'account', label: 'অ্যাকাউন্ট' },
];

export function AdminPanel() {
  const { isAdminLoggedIn, adminCredentials, adminLogout, orders, products, customers } = useAdmin();
  const navigate = useNavigate();
  const [section, setSection] = useState<Section>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAdminLoggedIn) {
    navigate('/admin/login');
    return null;
  }

  const handleLogout = () => { adminLogout(); navigate('/admin/login'); };

  const totalRevenue = orders.reduce((s, o) => s + (o.status !== 'বাতিল' ? o.total : 0), 0);

  return (
    <div className="min-h-screen bg-[#FFF8F3] flex" style={{ fontFamily: "'Hind Siliguri', sans-serif" }}>
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#3D1F0F] flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:flex`}>
        {/* Logo */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#B76E79] to-[#D4956A] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white">অ</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">অলংকার কুঞ্জ - TSR</p>
              <p className="text-[#D4956A] text-xs">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Admin Info */}
        <div className="px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#B76E79]/30 rounded-full flex items-center justify-center">
              <Users size={14} className="text-[#D4956A]" />
            </div>
            <div>
              <p className="text-white text-xs font-medium">{adminCredentials.displayName}</p>
              <p className="text-white/40 text-xs">Super Admin</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          {GROUPS.map(group => (
            <div key={group.key} className="mb-4">
              <p className="text-white/30 text-xs px-3 mb-1 uppercase tracking-wider">{group.label}</p>
              {NAV_ITEMS.filter(n => n.group === group.key).map(({ key, label, icon: Icon }) => (
                <button key={key}
                  onClick={() => { setSection(key); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-colors mb-0.5 ${
                    section === key ? 'bg-[#B76E79] text-white' : 'text-white/60 hover:bg-white/10 hover:text-white'
                  }`}>
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-white/10">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors">
            <LogOut size={16} /> লগআউট
          </button>
          <Link to="/" target="_blank"
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white hover:bg-white/5 transition-colors mt-0.5">
            <Eye size={16} /> ওয়েবসাইট দেখুন ↗
          </Link>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-[#B76E79]/10 px-4 py-3 flex items-center justify-between sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 text-[#3D1F0F] hover:bg-[#FFE4EC] rounded-lg transition-colors">
              <Menu size={20} />
            </button>
            <h2 className="text-[#3D1F0F] font-semibold text-sm">
              {NAV_ITEMS.find(n => n.key === section)?.label || 'ড্যাশবোর্ড'}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[#9C6E63] bg-[#FFF0F5] px-3 py-1.5 rounded-full">
              <Bell size={12} /> {orders.filter(o => o.status === 'অপেক্ষায়').length} নতুন অর্ডার
            </div>
            <button onClick={handleLogout} className="p-2 text-[#9C6E63] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {section === 'dashboard' && <DashboardSection totalRevenue={totalRevenue} />}
          {section === 'products' && <ProductsSection onAdd={() => setSection('add-product')} />}
          {section === 'add-product' && <AddProductSection onBack={() => setSection('products')} />}
          {section === 'categories' && <CategoriesSection />}
          {section === 'orders' && <OrdersSection />}
          {section === 'customers' && <CustomersSection />}
          {section === 'banners' && <BannersSection />}
          {section === 'homepage' && <HomepageSection />}
          {section === 'content' && <ContentSection />}
          {section === 'faq' && <FAQSection />}
          {section === 'social' && <SocialSection />}
          {section === 'site-settings' && <SiteSettingsSection />}
          {section === 'payment' && <PaymentSection />}
          {section === 'shipping' && <ShippingSection />}
          {section === 'media' && <MediaSection />}
          {section === 'password' && <PasswordSection />}
          {section === 'help' && <HelpSection />}
        </main>
      </div>
    </div>
  );
}

/* ── Dashboard ── */
function DashboardSection({ totalRevenue }: { totalRevenue: number }) {
  const { orders, products, customers } = useAdmin();
  const pending = orders.filter(o => o.status === 'অপেক্ষায়').length;

  const monthlySales = Array.from({ length: 6 }, (_, i) => {
    const months = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রি', 'মে', 'জুন'];
    const monthOrders = orders.filter((_, oi) => oi % 6 === i);
    return { month: months[i], sales: monthOrders.reduce((s, o) => s + o.total, 0), orders: monthOrders.length };
  });

  const stats = [
    { icon: ShoppingBag, label: 'মোট অর্ডার', value: orders.length, sub: `${pending} অপেক্ষায়`, color: '#B76E79' },
    { icon: TrendingUp, label: 'মোট রাজস্ব', value: `৳${totalRevenue.toLocaleString('bn-BD')}`, sub: 'বাতিল ছাড়া', color: '#D4956A' },
    { icon: Package, label: 'মোট পণ্য', value: products.length, sub: 'স্টকে', color: '#9C6E63' },
    { icon: Users, label: 'মোট গ্রাহক', value: customers.length, sub: 'নিবন্ধিত', color: '#B76E79' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ icon: Icon, label, value, sub, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10">
            <div className="flex justify-between items-start mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: color + '20' }}>
                <Icon size={18} style={{ color }} />
              </div>
            </div>
            <p className="text-[#3D1F0F] font-bold" style={{ fontSize: '1.3rem' }}>{value}</p>
            <p className="text-[#3D1F0F] text-sm font-medium">{label}</p>
            <p className="text-[#9C6E63] text-xs">{sub}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10">
        <h3 className="text-[#3D1F0F] font-semibold mb-4">মাসিক বিক্রয়</h3>
        {orders.length === 0 ? (
          <div className="h-40 flex items-center justify-center text-[#9C6E63] text-sm">
            <div className="text-center">
              <ShoppingCart size={32} className="mx-auto mb-2 opacity-30" />
              এখনো কোনো অর্ডার নেই
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlySales}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5E8E0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9C6E63' }} />
              <YAxis tick={{ fontSize: 12, fill: '#9C6E63' }} />
              <Tooltip />
              <Bar dataKey="sales" fill="#B76E79" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {orders.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10">
          <h3 className="text-[#3D1F0F] font-semibold mb-4">সাম্প্রতিক অর্ডার</h3>
          <div className="space-y-2">
            {orders.slice(0, 5).map(o => (
              <div key={o.id} className="flex items-center justify-between py-2 border-b border-[#B76E79]/5 last:border-0">
                <div>
                  <p className="text-[#3D1F0F] text-sm font-medium">{o.customerName}</p>
                  <p className="text-[#9C6E63] text-xs">{o.id} · {o.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#B76E79] font-semibold text-sm">৳{o.total.toLocaleString()}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLORS[o.status]}`}>{o.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const STATUS_COLORS: Record<string, string> = {
  'অপেক্ষায়': 'bg-yellow-100 text-yellow-700',
  'প্রক্রিয়াধীন': 'bg-blue-100 text-blue-700',
  'শিপড': 'bg-purple-100 text-purple-700',
  'ডেলিভারড': 'bg-green-100 text-green-700',
  'বাতিল': 'bg-red-100 text-red-700',
};

/* ── Products ── */
function ProductsSection({ onAdd }: { onAdd: () => void }) {
  const { products, deleteProduct, updateProduct } = useAdmin();
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <p className="text-[#9C6E63] text-sm">{products.length}টি পণ্য</p>
        <button onClick={onAdd} className="flex items-center gap-2 bg-[#B76E79] text-white px-5 py-2.5 rounded-full text-sm hover:bg-[#a05d6a] transition-colors">
          <Plus size={16} /> নতুন পণ্য যোগ
        </button>
      </div>
      {products.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-[#B76E79]/10">
          <Package size={48} className="text-[#B76E79]/30 mx-auto mb-3" />
          <p className="text-[#3D1F0F] font-medium mb-1">কোনো পণ্য নেই</p>
          <p className="text-[#9C6E63] text-sm mb-4">প্রথম পণ্যটি যোগ করুন</p>
          <button onClick={onAdd} className="bg-[#B76E79] text-white px-6 py-2.5 rounded-full text-sm hover:bg-[#a05d6a]">পণ্য যোগ করুন</button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#B76E79]/10 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#FFF8F3]">
                <tr>{['পণ্য', 'ক্যাটাগরি', 'দাম', 'স্টক', 'স্ট্যাটাস', 'অ্যাকশন'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[#9C6E63] text-xs font-medium">{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {products.map((p, i) => (
                  <tr key={p.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FFF8F3]'}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#FFF0F5] rounded-lg overflow-hidden flex-shrink-0">
                          {p.images[0] ? (
                            <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#B76E79] text-xs">IMG</div>
                          )}
                        </div>
                        <span className="text-sm text-[#3D1F0F] font-medium max-w-[150px] truncate">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#9C6E63]">{p.category}</td>
                    <td className="px-4 py-3 text-sm font-medium text-[#B76E79]">৳{p.price.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${p.stock <= 5 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>{p.stock}টি</span>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => updateProduct(p.id, { active: !p.active })}
                        className={`text-xs flex items-center gap-1 ${p.active ? 'text-green-600' : 'text-[#9C6E63]'}`}>
                        {p.active ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                        {p.active ? 'সক্রিয়' : 'নিষ্ক্রিয়'}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => deleteProduct(p.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Add Product ── */
function AddProductSection({ onBack }: { onBack: () => void }) {
  const { addProduct, categories } = useAdmin();
  const [form, setForm] = useState({
    name: '', category: '', price: 0, originalPrice: 0, discount: 0,
    stock: 0, description: '', tags: '', material: '', weight: '',
    colors: '', sizes: '', isNew: false, isBestSeller: false, isFeatured: false, isLimited: false,
    images: ['', '', ''], active: true,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!form.name || !form.category || form.price <= 0) return;
    addProduct({
      ...form,
      images: form.images.filter(Boolean),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      colors: form.colors.split(',').map(c => c.trim()).filter(Boolean),
      sizes: form.sizes.split(',').map(s => s.trim()).filter(Boolean),
      occasion: [],
    });
    setSaved(true);
    setTimeout(() => { setSaved(false); onBack(); }, 1000);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <button onClick={onBack} className="p-2 text-[#9C6E63] hover:bg-[#FFE4EC] rounded-lg">←</button>
        <h3 className="text-[#3D1F0F] font-bold">নতুন পণ্য যোগ করুন</h3>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <Card title="মূল তথ্য">
          <Field label="পণ্যের নাম *" required>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="পণ্যের নাম বাংলায়" className={inputCls} />
          </Field>
          <Field label="ক্যাটাগরি *" required>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className={inputCls}>
              <option value="">ক্যাটাগরি নির্বাচন</option>
              {categories.filter(c => c.active).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <div className="grid grid-cols-3 gap-3">
            <Field label="মূল দাম (৳) *"><input type="number" value={form.price || ''} onChange={e => setForm({ ...form, price: +e.target.value })} className={inputCls} placeholder="0" /></Field>
            <Field label="আসল দাম (৳)"><input type="number" value={form.originalPrice || ''} onChange={e => setForm({ ...form, originalPrice: +e.target.value })} className={inputCls} placeholder="0" /></Field>
            <Field label="স্টক"><input type="number" value={form.stock || ''} onChange={e => setForm({ ...form, stock: +e.target.value })} className={inputCls} placeholder="0" /></Field>
          </div>
          <Field label="বিবরণ"><textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className={`${inputCls} resize-none`} rows={3} placeholder="পণ্যের বিস্তারিত বিবরণ" /></Field>
        </Card>
        <Card title="বিস্তারিত তথ্য">
          <Field label="উপকরণ"><input value={form.material} onChange={e => setForm({ ...form, material: e.target.value })} className={inputCls} placeholder="গোল্ড প্লেটেড ব্রাস" /></Field>
          <Field label="ওজন"><input value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })} className={inputCls} placeholder="৮০ গ্রাম" /></Field>
          <Field label="রঙ (কমা দিয়ে আলাদা করুন)"><input value={form.colors} onChange={e => setForm({ ...form, colors: e.target.value })} className={inputCls} placeholder="গোল্ড, রোজ গোল্ড, সিলভার" /></Field>
          <Field label="সাইজ (কমা দিয়ে আলাদা করুন)"><input value={form.sizes} onChange={e => setForm({ ...form, sizes: e.target.value })} className={inputCls} placeholder="S, M, L, XL" /></Field>
          <Field label="ট্যাগ (কমা দিয়ে আলাদা করুন)"><input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className={inputCls} placeholder="গোল্ড, হ্যান্ডমেড, বিয়ে" /></Field>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {[['isNew', 'নতুন'], ['isBestSeller', 'বেস্ট সেলার'], ['isFeatured', 'ফিচার্ড'], ['isLimited', 'সীমিত']].map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(form as any)[key]} onChange={e => setForm({ ...form, [key]: e.target.checked })} className="accent-[#B76E79]" />
                <span className="text-[#3D1F0F] text-sm">{label}</span>
              </label>
            ))}
          </div>
        </Card>
        <Card title="পণ্যের ছবি (URL)" cls="md:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {form.images.map((img, i) => (
              <div key={i}>
                <label className="block text-[#9C6E63] text-xs mb-1">ছবি {i + 1} URL</label>
                <input
                  value={img}
                  onChange={e => { const imgs = [...form.images]; imgs[i] = e.target.value; setForm({ ...form, images: imgs }); }}
                  placeholder="https://example.com/image.jpg"
                  className={inputCls}
                />
                {img && <img src={img} alt="" className="mt-2 h-20 w-full object-cover rounded-lg bg-[#FFF0F5]" />}
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="mt-5 flex gap-3">
        <button onClick={handleSave}
          className={`flex items-center gap-2 px-8 py-3 rounded-full text-white font-medium transition-all ${saved ? 'bg-green-500' : 'bg-[#B76E79] hover:bg-[#a05d6a]'}`}>
          {saved ? <><Check size={16} /> সংরক্ষিত হয়েছে!</> : <><Plus size={16} /> পণ্য সংরক্ষণ করুন</>}
        </button>
        <button onClick={onBack} className="px-8 py-3 rounded-full border border-[#B76E79]/30 text-[#B76E79] hover:bg-[#FFE4EC]">বাতিল</button>
      </div>
    </div>
  );
}

/* ── Categories ── */
function CategoriesSection() {
  const { categories, addCategory, updateCategory, deleteCategory } = useAdmin();
  const [form, setForm] = useState({ name: '', icon: '', description: '' });
  const [editing, setEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ name: '', icon: '' });

  return (
    <div className="space-y-5">
      <Card title="নতুন ক্যাটাগরি যোগ করুন">
        <div className="grid sm:grid-cols-3 gap-3">
          <Field label="ক্যাটাগরির নাম *"><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="ক্যাটাগরির নাম" /></Field>
          <Field label="আইকন (ইমোজি)"><input value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })} className={inputCls} placeholder="💎" /></Field>
          <Field label="বিবরণ"><input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className={inputCls} placeholder="ঐচ্ছিক" /></Field>
        </div>
        <button onClick={() => { if (form.name) { addCategory({ ...form, active: true, order: categories.length + 1 }); setForm({ name: '', icon: '', description: '' }); } }}
          className="mt-3 flex items-center gap-2 bg-[#B76E79] text-white px-6 py-2.5 rounded-full text-sm hover:bg-[#a05d6a]">
          <Plus size={16} /> ক্যাটাগরি যোগ
        </button>
      </Card>

      <div className="bg-white rounded-2xl border border-[#B76E79]/10 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-[#B76E79]/10"><h3 className="font-semibold text-[#3D1F0F]">সব ক্যাটাগরি ({categories.length}টি)</h3></div>
        <div className="divide-y divide-[#B76E79]/5">
          {categories.map(cat => (
            <div key={cat.id} className="flex items-center gap-3 px-4 py-3">
              <span className="text-xl">{cat.icon}</span>
              {editing === cat.id ? (
                <div className="flex-1 flex gap-2">
                  <input value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} className="flex-1 border border-[#B76E79]/20 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-[#B76E79]" />
                  <input value={editForm.icon} onChange={e => setEditForm({ ...editForm, icon: e.target.value })} className="w-16 border border-[#B76E79]/20 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-[#B76E79]" />
                  <button onClick={() => { updateCategory(cat.id, editForm); setEditing(null); }} className="bg-green-500 text-white px-3 py-1.5 rounded-lg text-xs"><Check size={14} /></button>
                  <button onClick={() => setEditing(null)} className="border border-[#B76E79]/20 px-3 py-1.5 rounded-lg text-xs"><X size={14} /></button>
                </div>
              ) : (
                <>
                  <span className="flex-1 text-[#3D1F0F] text-sm font-medium">{cat.name}</span>
                  <button onClick={() => updateCategory(cat.id, { active: !cat.active })}
                    className={`text-xs ${cat.active ? 'text-green-600' : 'text-[#9C6E63]'}`}>
                    {cat.active ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                  </button>
                  <button onClick={() => { setEditing(cat.id); setEditForm({ name: cat.name, icon: cat.icon }); }}
                    className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit size={14} /></button>
                  <button onClick={() => deleteCategory(cat.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Orders ── */
function OrdersSection() {
  const { orders, updateOrderStatus } = useAdmin();
  const statuses: AdminOrder['status'][] = ['অপেক্ষায়', 'প্রক্রিয়াধীন', 'শিপড', 'ডেলিভারড', 'বাতিল'];

  if (orders.length === 0) return (
    <div className="bg-white rounded-2xl p-12 text-center border border-[#B76E79]/10">
      <ShoppingBag size={48} className="text-[#B76E79]/30 mx-auto mb-3" />
      <p className="text-[#3D1F0F] font-medium mb-1">কোনো অর্ডার নেই</p>
      <p className="text-[#9C6E63] text-sm">গ্রাহকরা অর্ডার করলে এখানে দেখা যাবে</p>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-[#B76E79]/10 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#FFF8F3]">
            <tr>{['অর্ডার', 'গ্রাহক', 'পরিমাণ', 'তারিখ', 'স্ট্যাটাস পরিবর্তন', 'মোট'].map(h => (
              <th key={h} className="text-left px-4 py-3 text-[#9C6E63] text-xs font-medium">{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={o.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FFF8F3]'}>
                <td className="px-4 py-3 text-sm font-medium text-[#B76E79]">{o.id}</td>
                <td className="px-4 py-3">
                  <p className="text-sm text-[#3D1F0F]">{o.customerName}</p>
                  <p className="text-xs text-[#9C6E63]">{o.customerPhone}</p>
                </td>
                <td className="px-4 py-3 text-xs text-[#9C6E63]">{o.items.length}টি পণ্য</td>
                <td className="px-4 py-3 text-xs text-[#9C6E63]">{o.date}</td>
                <td className="px-4 py-3">
                  <select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value as AdminOrder['status'])}
                    className="border border-[#B76E79]/20 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-[#B76E79] bg-white">
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-[#B76E79]">৳{o.total.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


/* ── Customers ── */
function CustomersSection() {
  const { customers } = useAdmin();
  if (customers.length === 0) return (
    <div className="bg-white rounded-2xl p-12 text-center border border-[#B76E79]/10">
      <Users size={48} className="text-[#B76E79]/30 mx-auto mb-3" />
      <p className="text-[#3D1F0F] font-medium mb-1">কোনো গ্রাহক নেই</p>
      <p className="text-[#9C6E63] text-sm">গ্রাহকরা অর্ডার করলে এখানে দেখা যাবে</p>
    </div>
  );
  return (
    <div className="bg-white rounded-2xl border border-[#B76E79]/10 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#FFF8F3]">
            <tr>{['নাম', 'ফোন', 'জেলা', 'অর্ডার', 'মোট খরচ', 'যোগদান'].map(h => (
              <th key={h} className="text-left px-4 py-3 text-[#9C6E63] text-xs font-medium">{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={c.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FFF8F3]'}>
                <td className="px-4 py-3 text-sm font-medium text-[#3D1F0F]">{c.name}</td>
                <td className="px-4 py-3 text-sm text-[#9C6E63]">{c.phone}</td>
                <td className="px-4 py-3 text-sm text-[#9C6E63]">{c.district}</td>
                <td className="px-4 py-3 text-sm font-medium text-[#B76E79]">{c.totalOrders}টি</td>
                <td className="px-4 py-3 text-sm font-medium text-[#B76E79]">৳{c.totalSpent.toLocaleString()}</td>
                <td className="px-4 py-3 text-xs text-[#9C6E63]">{c.joinDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Banners ── */
function BannersSection() {
  const { bannerSlides, updateBannerSlides } = useAdmin();
  const [editing, setEditing] = useState<string | null>(null);

  const update = (id: string, changes: Partial<BannerSlide>) => {
    updateBannerSlides(bannerSlides.map(s => s.id === id ? { ...s, ...changes } : s));
  };
  const addSlide = () => {
    updateBannerSlides([...bannerSlides, { id: Date.now().toString(), active: true, image: '', title: '', subtitle: '', description: '', buttonText: 'দেখুন', buttonLink: '/products', badge: '' }]);
  };
  const deleteSlide = (id: string) => updateBannerSlides(bannerSlides.filter(s => s.id !== id));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-[#9C6E63] text-sm">{bannerSlides.length}টি স্লাইড</p>
        <button onClick={addSlide} className="flex items-center gap-2 bg-[#B76E79] text-white px-5 py-2.5 rounded-full text-sm hover:bg-[#a05d6a]"><Plus size={16} /> স্লাইড যোগ</button>
      </div>
      {bannerSlides.map((slide, i) => (
        <div key={slide.id} className="bg-white rounded-2xl border border-[#B76E79]/10 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-[#B76E79]/10">
            <span className="text-[#3D1F0F] font-medium text-sm">স্লাইড {i + 1}: {slide.title || 'অশিরোনাম'}</span>
            <div className="flex gap-2">
              <button onClick={() => update(slide.id, { active: !slide.active })}
                className={`text-xs flex items-center gap-1 px-3 py-1.5 rounded-full ${slide.active ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                {slide.active ? 'সক্রিয়' : 'নিষ্ক্রিয়'}
              </button>
              <button onClick={() => setEditing(editing === slide.id ? null : slide.id)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit size={14} /></button>
              <button onClick={() => deleteSlide(slide.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
            </div>
          </div>
          {editing === slide.id && (
            <div className="p-4 grid sm:grid-cols-2 gap-3">
              <Field label="ইমেজ URL"><input value={slide.image} onChange={e => update(slide.id, { image: e.target.value })} className={inputCls} placeholder="https://..." /></Field>
              <Field label="ব্যাজ টেক্সট"><input value={slide.badge} onChange={e => update(slide.id, { badge: e.target.value })} className={inputCls} /></Field>
              <Field label="প্রধান শিরোনাম"><input value={slide.title} onChange={e => update(slide.id, { title: e.target.value })} className={inputCls} /></Field>
              <Field label="সাব শিরোনাম"><input value={slide.subtitle} onChange={e => update(slide.id, { subtitle: e.target.value })} className={inputCls} /></Field>
              <Field label="বিবরণ" cls="sm:col-span-2"><textarea value={slide.description} onChange={e => update(slide.id, { description: e.target.value })} className={`${inputCls} resize-none`} rows={2} /></Field>
              <Field label="বাটন টেক্সট"><input value={slide.buttonText} onChange={e => update(slide.id, { buttonText: e.target.value })} className={inputCls} /></Field>
              <Field label="বাটন লিংক"><input value={slide.buttonLink} onChange={e => update(slide.id, { buttonLink: e.target.value })} className={inputCls} /></Field>
              {slide.image && <div className="sm:col-span-2"><img src={slide.image} alt="" className="h-32 w-full object-cover rounded-xl" /></div>}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Homepage ── */
function HomepageSection() {
  const { homepageSettings, updateHomepageSettings } = useAdmin();
  const [s, setS] = useState(homepageSettings);
  const save = () => { updateHomepageSettings(s); alert('হোমপেজ সেটিংস সংরক্ষিত হয়েছে!'); };

  return (
    <div className="space-y-5">
      <Card title="ঘোষণা বার">
        <div className="flex items-center gap-3 mb-3">
          <label className="text-[#3D1F0F] text-sm">ঘোষণা বার সক্রিয়</label>
          <button onClick={() => setS({ ...s, announcementBarEnabled: !s.announcementBarEnabled })}
            className={`${s.announcementBarEnabled ? 'text-green-600' : 'text-[#9C6E63]'}`}>
            {s.announcementBarEnabled ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
          </button>
        </div>
        <Field label="ঘোষণা বার টেক্সট">
          <input value={s.announcementBar} onChange={e => setS({ ...s, announcementBar: e.target.value })} className={inputCls} />
        </Field>
      </Card>
      <Card title="সেকশন দৃশ্যমানতা">
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            ['showNewArrivalSection', 'নতুন আগমন সেকশন'],
            ['showBestSellerSection', 'বেস্ট সেলার সেকশন'],
            ['showTestimonialsSection', 'রিভিউ সেকশন'],
            ['showInstagramSection', 'ইন্সটাগ্রাম সেকশন'],
            ['showNewsletterSection', 'নিউজলেটার সেকশন'],
          ].map(([key, label]) => (
            <label key={key} className="flex items-center justify-between p-3 bg-[#FFF8F3] rounded-xl cursor-pointer">
              <span className="text-[#3D1F0F] text-sm">{label}</span>
              <button onClick={() => setS({ ...s, [key]: !(s as any)[key] })}
                className={(s as any)[key] ? 'text-green-600' : 'text-[#9C6E63]'}>
                {(s as any)[key] ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
              </button>
            </label>
          ))}
        </div>
      </Card>
      <button onClick={save} className="flex items-center gap-2 bg-[#B76E79] text-white px-8 py-3 rounded-full hover:bg-[#a05d6a]"><Check size={16} /> সংরক্ষণ করুন</button>
    </div>
  );
}

/* ── Content ── */
function ContentSection() {
  const { contentPages, updateContentPages } = useAdmin();
  const [s, setS] = useState(contentPages);
  const [saved, setSaved] = useState(false);
  const save = () => { updateContentPages(s); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const fields = [
    { key: 'contactPhone', label: 'যোগাযোগ ফোন নম্বর', multi: false },
    { key: 'contactEmail', label: 'যোগাযোগ ইমেইল', multi: false },
    { key: 'contactAddress', label: 'ঠিকানা', multi: false },
    { key: 'businessHours', label: 'ব্যবসার সময়', multi: false },
    { key: 'aboutUs', label: 'আমাদের সম্পর্কে', multi: true },
    { key: 'ourStory', label: 'আমাদের গল্প', multi: true },
    { key: 'brandMission', label: 'ব্র্যান্ড মিশন', multi: true },
    { key: 'privacyPolicy', label: 'গোপনীয়তা নীতি', multi: true },
    { key: 'termsConditions', label: 'শর্তাবলী', multi: true },
    { key: 'returnPolicy', label: 'রিটার্ন পলিসি', multi: true },
    { key: 'shippingPolicy', label: 'শিপিং পলিসি', multi: true },
  ];

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-4 mb-5">
        {fields.map(({ key, label, multi }) => (
          <Field key={key} label={label} cls={multi ? 'md:col-span-2' : ''}>
            {multi ? (
              <textarea value={(s as any)[key]} onChange={e => setS({ ...s, [key]: e.target.value })}
                className={`${inputCls} resize-none`} rows={4} />
            ) : (
              <input value={(s as any)[key]} onChange={e => setS({ ...s, [key]: e.target.value })} className={inputCls} />
            )}
          </Field>
        ))}
      </div>
      <button onClick={save}
        className={`flex items-center gap-2 px-8 py-3 rounded-full text-white font-medium transition-colors ${saved ? 'bg-green-500' : 'bg-[#B76E79] hover:bg-[#a05d6a]'}`}>
        {saved ? <><Check size={16} /> সংরক্ষিত!</> : <><Check size={16} /> সংরক্ষণ করুন</>}
      </button>
    </div>
  );
}

/* ── FAQ ── */
function FAQSection() {
  const { faqItems, updateFaqItems } = useAdmin();
  const [form, setForm] = useState({ question: '', answer: '' });

  const add = () => {
    if (!form.question || !form.answer) return;
    updateFaqItems([...faqItems, { id: Date.now().toString(), ...form, active: true }]);
    setForm({ question: '', answer: '' });
  };
  const remove = (id: string) => updateFaqItems(faqItems.filter(f => f.id !== id));
  const toggle = (id: string) => updateFaqItems(faqItems.map(f => f.id === id ? { ...f, active: !f.active } : f));

  return (
    <div className="space-y-4">
      <Card title="নতুন FAQ যোগ করুন">
        <Field label="প্রশ্ন"><input value={form.question} onChange={e => setForm({ ...form, question: e.target.value })} className={inputCls} placeholder="প্রশ্ন লিখুন" /></Field>
        <Field label="উত্তর"><textarea value={form.answer} onChange={e => setForm({ ...form, answer: e.target.value })} className={`${inputCls} resize-none mt-3`} rows={3} placeholder="উত্তর লিখুন" /></Field>
        <button onClick={add} className="mt-3 flex items-center gap-2 bg-[#B76E79] text-white px-6 py-2.5 rounded-full text-sm hover:bg-[#a05d6a]"><Plus size={16} /> যোগ করুন</button>
      </Card>
      <div className="space-y-2">
        {faqItems.map(faq => (
          <div key={faq.id} className="bg-white rounded-xl border border-[#B76E79]/10 p-4 flex gap-3">
            <div className="flex-1">
              <p className="text-[#3D1F0F] font-medium text-sm">{faq.question}</p>
              <p className="text-[#9C6E63] text-xs mt-1">{faq.answer}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => toggle(faq.id)} className={faq.active ? 'text-green-600' : 'text-[#9C6E63]'}>
                {faq.active ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
              </button>
              <button onClick={() => remove(faq.id)} className="text-red-500 hover:bg-red-50 p-1 rounded"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Social ── */
function SocialSection() {
  const { socialSettings, updateSocialSettings } = useAdmin();
  const [s, setS] = useState(socialSettings);
  const [saved, setSaved] = useState(false);
  const save = () => { updateSocialSettings(s); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <Card title="সোশ্যাল মিডিয়া লিংক">
      <div className="grid sm:grid-cols-2 gap-4">
        {[
          { key: 'facebookUrl', label: '🔵 Facebook Page URL' },
          { key: 'instagramUrl', label: '🟣 Instagram URL' },
          { key: 'whatsappNumber', label: '🟢 WhatsApp নম্বর (দেশ কোডসহ)' },
          { key: 'messengerUrl', label: '💬 Messenger URL' },
          { key: 'youtubeUrl', label: '🔴 YouTube URL (ঐচ্ছিক)' },
        ].map(({ key, label }) => (
          <Field key={key} label={label}>
            <input value={(s as any)[key]} onChange={e => setS({ ...s, [key]: e.target.value })} className={inputCls} />
          </Field>
        ))}
      </div>
      <button onClick={save} className={`mt-4 flex items-center gap-2 px-8 py-3 rounded-full text-white font-medium ${saved ? 'bg-green-500' : 'bg-[#B76E79] hover:bg-[#a05d6a]'}`}>
        {saved ? <><Check size={16} /> সংরক্ষিত!</> : <><Check size={16} /> সংরক্ষণ করুন</>}
      </button>
    </Card>
  );
}

/* ── Site Settings ── */
function SiteSettingsSection() {
  const { siteSettings, updateSiteSettings } = useAdmin();
  const [s, setS] = useState(siteSettings);
  const [saved, setSaved] = useState(false);
  const save = () => { updateSiteSettings(s); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <Card title="ওয়েবসাইট সেটিংস">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="ওয়েবসাইটের নাম"><input value={s.siteName} onChange={e => setS({ ...s, siteName: e.target.value })} className={inputCls} /></Field>
        <Field label="ট্যাগলাইন"><input value={s.tagline} onChange={e => setS({ ...s, tagline: e.target.value })} className={inputCls} /></Field>
        <Field label="প্রাথমিক রঙ (হেক্স)"><div className="flex gap-2"><input type="color" value={s.primaryColor} onChange={e => setS({ ...s, primaryColor: e.target.value })} className="w-12 h-10 rounded cursor-pointer border-0" /><input value={s.primaryColor} onChange={e => setS({ ...s, primaryColor: e.target.value })} className={inputCls} /></div></Field>
        <Field label="অ্যাকসেন্ট রঙ (হেক্স)"><div className="flex gap-2"><input type="color" value={s.accentColor} onChange={e => setS({ ...s, accentColor: e.target.value })} className="w-12 h-10 rounded cursor-pointer border-0" /><input value={s.accentColor} onChange={e => setS({ ...s, accentColor: e.target.value })} className={inputCls} /></div></Field>
        <Field label="মেটা বিবরণ (SEO)" cls="sm:col-span-2"><textarea value={s.metaDescription} onChange={e => setS({ ...s, metaDescription: e.target.value })} className={`${inputCls} resize-none`} rows={2} /></Field>
        <Field label="ফুটার টেক্সট" cls="sm:col-span-2"><input value={s.footerText} onChange={e => setS({ ...s, footerText: e.target.value })} className={inputCls} /></Field>
      </div>
      <button onClick={save} className={`mt-4 flex items-center gap-2 px-8 py-3 rounded-full text-white font-medium ${saved ? 'bg-green-500' : 'bg-[#B76E79] hover:bg-[#a05d6a]'}`}>
        {saved ? <><Check size={16} /> সংরক্ষিত!</> : <><Check size={16} /> সংরক্ষণ করুন</>}
      </button>
    </Card>
  );
}

/* ── Payment ── */
function PaymentSection() {
  const { paymentSettings, updatePaymentSettings } = useAdmin();
  const [s, setS] = useState(paymentSettings);
  const [saved, setSaved] = useState(false);
  const save = () => { updatePaymentSettings(s); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <Card title="পেমেন্ট সেটিংস">
      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        {[
          { key: 'bkashNumber', label: '🔴 bKash নম্বর', enabled: 'bkashEnabled' },
          { key: 'nagadNumber', label: '🟠 Nagad নম্বর', enabled: 'nagadEnabled' },
          { key: 'rocketNumber', label: '🟣 Rocket নম্বর', enabled: 'rocketEnabled' },
        ].map(({ key, label, enabled }) => (
          <div key={key}>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[#3D1F0F] text-sm font-medium">{label}</label>
              <button onClick={() => setS({ ...s, [enabled]: !(s as any)[enabled] })}
                className={(s as any)[enabled] ? 'text-green-600' : 'text-[#9C6E63]'}>
                {(s as any)[enabled] ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
              </button>
            </div>
            <input value={(s as any)[key]} onChange={e => setS({ ...s, [key]: e.target.value })} className={inputCls} placeholder="01XXXXXXXXX" />
          </div>
        ))}
        <div className="flex items-center justify-between p-3 bg-[#FFF8F3] rounded-xl">
          <span className="text-[#3D1F0F] text-sm font-medium">🚗 ক্যাশ অন ডেলিভারি</span>
          <button onClick={() => setS({ ...s, codEnabled: !s.codEnabled })} className={s.codEnabled ? 'text-green-600' : 'text-[#9C6E63]'}>
            {s.codEnabled ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
          </button>
        </div>
      </div>
      <button onClick={save} className={`flex items-center gap-2 px-8 py-3 rounded-full text-white font-medium ${saved ? 'bg-green-500' : 'bg-[#B76E79] hover:bg-[#a05d6a]'}`}>
        {saved ? <><Check size={16} /> সংরক্ষিত!</> : <><Check size={16} /> সংরক্ষণ করুন</>}
      </button>
    </Card>
  );
}

/* ── Shipping ── */
function ShippingSection() {
  const { shippingSettings, updateShippingSettings } = useAdmin();
  const [s, setS] = useState(shippingSettings);
  const [saved, setSaved] = useState(false);
  const save = () => { updateShippingSettings(s); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <Card title="শিপিং সেটিংস">
      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <Field label="ঢাকা সিটি ডেলিভারি চার্জ (৳)"><input type="number" value={s.dhakaCityCharge} onChange={e => setS({ ...s, dhakaCityCharge: +e.target.value })} className={inputCls} /></Field>
        <Field label="ঢাকার বাইরে ডেলিভারি চার্জ (৳)"><input type="number" value={s.outsideDhakaCharge} onChange={e => setS({ ...s, outsideDhakaCharge: +e.target.value })} className={inputCls} /></Field>
        <Field label="ফ্রি শিপিং সীমা (৳)"><input type="number" value={s.freeShippingThreshold} onChange={e => setS({ ...s, freeShippingThreshold: +e.target.value })} className={inputCls} /></Field>
        <div className="flex items-center justify-between p-3 bg-[#FFF8F3] rounded-xl">
          <span className="text-[#3D1F0F] text-sm font-medium">ফ্রি শিপিং সক্রিয়</span>
          <button onClick={() => setS({ ...s, freeShippingEnabled: !s.freeShippingEnabled })} className={s.freeShippingEnabled ? 'text-green-600' : 'text-[#9C6E63]'}>
            {s.freeShippingEnabled ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
          </button>
        </div>
      </div>
      <button onClick={save} className={`flex items-center gap-2 px-8 py-3 rounded-full text-white font-medium ${saved ? 'bg-green-500' : 'bg-[#B76E79] hover:bg-[#a05d6a]'}`}>
        {saved ? <><Check size={16} /> সংরক্ষিত!</> : <><Check size={16} /> সংরক্ষণ করুন</>}
      </button>
    </Card>
  );
}

/* ── Media ── */
function MediaSection() {
  const { mediaLibrary, addMedia, deleteMedia } = useAdmin();
  const [url, setUrl] = useState('');

  return (
    <div className="space-y-4">
      <Card title="ইমেজ যোগ করুন (URL)">
        <div className="flex gap-3">
          <input value={url} onChange={e => setUrl(e.target.value)} placeholder="ইমেজ URL পেস্ট করুন" className={`${inputCls} flex-1`} />
          <button onClick={() => { if (url) { addMedia(url); setUrl(''); } }}
            className="flex items-center gap-2 bg-[#B76E79] text-white px-5 py-2.5 rounded-full text-sm hover:bg-[#a05d6a] whitespace-nowrap">
            <Upload size={16} /> যোগ করুন
          </button>
        </div>
      </Card>
      {mediaLibrary.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-[#B76E79]/10">
          <Image size={40} className="text-[#B76E79]/30 mx-auto mb-2" />
          <p className="text-[#9C6E63] text-sm">কোনো ইমেজ নেই। URL যোগ করুন।</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {mediaLibrary.map((u, i) => (
            <div key={i} className="relative group rounded-xl overflow-hidden bg-[#FFF0F5] aspect-square">
              <img src={u} alt="" className="w-full h-full object-cover" />
              <button onClick={() => deleteMedia(u)}
                className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Password ── */
function PasswordSection() {
  const { changePassword, adminCredentials } = useAdmin();
  const [form, setForm] = useState({ old: '', new: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handle = () => {
    setError('');
    if (form.new !== form.confirm) { setError('নতুন পাসওয়ার্ড মিলছে না'); return; }
    if (form.new.length < 6) { setError('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে'); return; }
    const ok = changePassword(form.old, form.new);
    if (ok) { setSuccess(true); setForm({ old: '', new: '', confirm: '' }); }
    else setError('পুরনো পাসওয়ার্ড সঠিক নয়');
  };

  return (
    <Card title="পাসওয়ার্ড পরিবর্তন করুন">
      <div className="max-w-md space-y-4">
        <p className="text-[#9C6E63] text-sm bg-[#FFF0F5] p-3 rounded-xl">
          বর্তমান অ্যাকাউন্ট: <strong className="text-[#B76E79]">{adminCredentials.displayName}</strong>
        </p>
        {['old', 'new', 'confirm'].map((key, i) => (
          <Field key={key} label={['পুরনো পাসওয়ার্ড', 'নতুন পাসওয়ার্ড', 'পাসওয়ার্ড নিশ্চিত করুন'][i]}>
            <input type="password" value={(form as any)[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} className={inputCls} placeholder="••••••••" />
          </Field>
        ))}
        {error && <p className="text-red-500 text-sm bg-red-50 p-3 rounded-xl">{error}</p>}
        {success && <p className="text-green-600 text-sm bg-green-50 p-3 rounded-xl">✅ পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!</p>}
        <button onClick={handle} className="flex items-center gap-2 bg-[#B76E79] text-white px-8 py-3 rounded-full hover:bg-[#a05d6a]">
          <Key size={16} /> পাসওয়ার্ড পরিবর্তন করুন
        </button>
      </div>
    </Card>
  );
}

/* ── Help ── */
function HelpSection() {
  const [open, setOpen] = useState<number | null>(0);
  const guides = [
    { title: '🔑 কীভাবে লগইন করবেন', content: '১. /admin/login পেজে যান\n২. ইউজারনেম: RRT Creation\n৩. পাসওয়ার্ড: rafika890@myjan\n৪. "লগইন করুন" বাটনে ক্লিক করুন\n৫. প্রথম লগইনের পর পাসওয়ার্ড পরিবর্তন করুন' },
    { title: '📦 কীভাবে পণ্য যোগ করবেন', content: '১. বাম মেনু থেকে "পণ্য ব্যবস্থাপনা" ক্লিক করুন\n২. "নতুন পণ্য যোগ" বাটনে ক্লিক করুন\n৩. পণ্যের নাম, ক্যাটাগরি, দাম ও স্টক পূরণ করুন\n৪. ছবির URL যোগ করুন (Unsplash বা অন্য সাইট থেকে)\n৫. "পণ্য সংরক্ষণ করুন" বাটনে ক্লিক করুন' },
    { title: '✏️ কীভাবে পণ্য এডিট করবেন', content: '১. "পণ্য ব্যবস্থাপনা" থেকে পণ্যের তালিকা দেখুন\n২. যে পণ্য পরিবর্তন করতে চান তার পাশে Edit বাটনে ক্লিক করুন\n৩. প্রয়োজনীয় পরিবর্তন করুন\n৪. "সংরক্ষণ করুন" বাটনে ক্লিক করুন' },
    { title: '🏠 কীভাবে হোমপেজ পরিবর্তন করবেন', content: '১. "হোমপেজ কন্ট্রোল" মেনুতে যান\n২. ঘোষণা বার টেক্সট পরিবর্তন করুন\n৩. যে সেকশনগুলো দেখাতে চান সেগুলো চালু করুন\n৪. "সংরক্ষণ করুন" বাটনে ক্লিক করুন' },
    { title: '🖼️ কীভাবে ব্যানার পরিবর্তন করবেন', content: '১. "ব্যানার স্লাইডার" মেনুতে যান\n২. যে স্লাইড পরিবর্তন করতে চান তার Edit বাটনে ক্লিক করুন\n৩. নতুন ইমেজ URL, শিরোনাম ও বিবরণ দিন\n৪. পরিবর্তন স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়' },
    { title: '📱 কীভাবে সোশ্যাল মিডিয়া লিংক পরিবর্তন করবেন', content: '১. "সোশ্যাল মিডিয়া" মেনুতে যান\n২. Facebook, Instagram, WhatsApp নম্বর আপডেট করুন\n৩. "সংরক্ষণ করুন" বাটনে ক্লিক করুন\n৪. পরিবর্তন সঙ্গে সঙ্গে ওয়েবসাইটে প্রতিফলিত হবে' },
    { title: '📦 কীভাবে অর্ডার ম্যানেজ করবেন', content: '১. "অর্ডার" মেনুতে যান\n২. সব অর্ডারের তালিকা দেখুন\n৩. অর্ডারের স্ট্যাটাস ড্রপডাউন থেকে পরিবর্তন করুন\n৪. "অপেক্ষায়" → "প্রক্রিয়াধীন" → "শিপড" → "ডেলিভারড"' },
    { title: '💳 কীভাবে পেমেন্ট তথ্য আপডেট করবেন', content: '১. "পেমেন্ট সেটিংস" মেনুতে যান\n২. bKash, Nagad, Rocket নম্বর আপডেট করুন\n৩. কোন পেমেন্ট পদ্ধতি সক্রিয়/নিষ্ক্রিয় করতে টগল বাটন ব্যবহার করুন\n৪. "সংরক্ষণ করুন" বাটনে ক্লিক করুন' },
  ];

  return (
    <div className="space-y-3">
      <div className="bg-gradient-to-br from-[#B76E79] to-[#D4956A] rounded-2xl p-6 text-white mb-5">
        <h3 className="font-bold mb-1" style={{ fontSize: '1.1rem' }}>🎉 স্বাগতম! আপনার Admin Panel সম্পূর্ণ প্রস্তুত</h3>
        <p className="text-white/90 text-sm">নিচের গাইডগুলো পড়ুন এবং কোড ছাড়াই আপনার ওয়েবসাইট পরিচালনা করুন।</p>
      </div>
      {guides.map(({ title, content }, i) => (
        <div key={i} className="bg-white rounded-2xl border border-[#B76E79]/10 overflow-hidden shadow-sm">
          <button onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between p-5 text-left">
            <span className="text-[#3D1F0F] font-medium">{title}</span>
            {open === i ? <ChevronUp size={18} className="text-[#B76E79]" /> : <ChevronDown size={18} className="text-[#9C6E63]" />}
          </button>
          {open === i && (
            <div className="px-5 pb-5 border-t border-[#B76E79]/10 pt-4">
              <pre className="text-[#9C6E63] text-sm whitespace-pre-wrap leading-relaxed" style={{ fontFamily: 'inherit' }}>{content}</pre>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

import { ChevronDown, ChevronUp, X } from 'lucide-react';

/* ── Helpers ── */
const inputCls = 'w-full border border-[#B76E79]/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#B76E79] bg-[#FFF8F3] text-[#3D1F0F]';

function Card({ title, children, cls = '' }: { title: string; children: React.ReactNode; cls?: string }) {
  return (
    <div className={`bg-white rounded-2xl border border-[#B76E79]/10 shadow-sm overflow-hidden ${cls}`}>
      <div className="px-5 py-4 border-b border-[#B76E79]/10">
        <h3 className="text-[#3D1F0F] font-semibold text-sm">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function Field({ label, children, required, cls = '' }: { label: string; children: React.ReactNode; required?: boolean; cls?: string }) {
  return (
    <div className={cls}>
      <label className="block text-[#3D1F0F] text-sm mb-1.5 font-medium">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}
