import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Eye, EyeOff, User, Lock, Mail, Phone } from 'lucide-react';
import { useStore } from '../data/store';

export function LoginPage() {
  const [email, setEmail] = useState('sumaiya@example.com');
  const [password, setPassword] = useState('123456');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const { login, isLoggedIn } = useStore();
  const navigate = useNavigate();

  if (isLoggedIn) {
    navigate('/dashboard');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = login(email, password);
    if (ok) navigate('/dashboard');
    else setError('ইমেইল বা পাসওয়ার্ড সঠিক নয়');
  };

  return (
    <div className="min-h-screen bg-[#FFF8F3] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#B76E79] to-[#D4956A] flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white text-2xl">অ</span>
          </div>
          <h1 className="text-[#3D1F0F]" style={{ fontSize: '1.6rem', fontWeight: 700 }}>স্বাগতম!</h1>
          <p className="text-[#9C6E63] text-sm">আপনার অ্যাকাউন্টে প্রবেশ করুন</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#B76E79]/10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[#3D1F0F] text-sm mb-1.5 font-medium">ইমেইল</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C6E63]" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="আপনার ইমেইল"
                  className="w-full pl-10 pr-4 py-3 border border-[#B76E79]/20 rounded-xl text-sm focus:outline-none focus:border-[#B76E79] bg-[#FFF8F3]"
                />
              </div>
            </div>
            <div>
              <label className="block text-[#3D1F0F] text-sm mb-1.5 font-medium">পাসওয়ার্ড</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C6E63]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="পাসওয়ার্ড"
                  className="w-full pl-10 pr-12 py-3 border border-[#B76E79]/20 rounded-xl text-sm focus:outline-none focus:border-[#B76E79] bg-[#FFF8F3]"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9C6E63]">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && <p className="text-red-500 text-xs bg-red-50 p-3 rounded-xl">{error}</p>}

            <p className="text-[#9C6E63] text-xs bg-[#FFF0F5] p-3 rounded-xl">
              ডেমো: ইমেইল — sumaiya@example.com | পাসওয়ার্ড — যেকোনো কিছু
            </p>

            <button type="submit"
              className="w-full bg-[#B76E79] text-white py-3.5 rounded-full font-medium hover:bg-[#a05d6a] transition-colors">
              লগইন করুন
            </button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-[#9C6E63] text-sm">
              অ্যাকাউন্ট নেই?{' '}
              <Link to="/register" className="text-[#B76E79] font-medium hover:text-[#a05d6a]">
                নতুন অ্যাকাউন্ট খুলুন
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { register, isLoggedIn } = useStore();
  const navigate = useNavigate();

  if (isLoggedIn) {
    navigate('/dashboard');
    return null;
  }

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'নাম প্রয়োজন';
    if (!form.email.includes('@')) e.email = 'সঠিক ইমেইল দিন';
    if (form.phone.length < 11) e.phone = 'সঠিক মোবাইল নম্বর দিন';
    if (form.password.length < 6) e.password = 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে';
    if (form.password !== form.confirm) e.confirm = 'পাসওয়ার্ড মিলছে না';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    register(form.name, form.email, form.password, form.phone);
    navigate('/dashboard');
  };

  const fields = [
    { key: 'name', label: 'পূর্ণ নাম', type: 'text', icon: User, placeholder: 'আপনার পূর্ণ নাম' },
    { key: 'email', label: 'ইমেইল', type: 'email', icon: Mail, placeholder: 'আপনার ইমেইল' },
    { key: 'phone', label: 'মোবাইল নম্বর', type: 'tel', icon: Phone, placeholder: '01XXXXXXXXX' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F3] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#B76E79] to-[#D4956A] flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white text-2xl">অ</span>
          </div>
          <h1 className="text-[#3D1F0F]" style={{ fontSize: '1.6rem', fontWeight: 700 }}>নতুন অ্যাকাউন্ট</h1>
          <p className="text-[#9C6E63] text-sm">অলংকার কুঞ্জ - TSR পরিবারে যোগ দিন</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#B76E79]/10">
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ key, label, type, icon: Icon, placeholder }) => (
              <div key={key}>
                <label className="block text-[#3D1F0F] text-sm mb-1.5 font-medium">{label}</label>
                <div className="relative">
                  <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C6E63]" />
                  <input
                    type={type}
                    value={(form as any)[key]}
                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-4 py-3 border border-[#B76E79]/20 rounded-xl text-sm focus:outline-none focus:border-[#B76E79] bg-[#FFF8F3]"
                  />
                </div>
                {(errors as any)[key] && <p className="text-red-500 text-xs mt-1">{(errors as any)[key]}</p>}
              </div>
            ))}

            <div>
              <label className="block text-[#3D1F0F] text-sm mb-1.5 font-medium">পাসওয়ার্ড</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C6E63]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="কমপক্ষে ৬ অক্ষর"
                  className="w-full pl-10 pr-12 py-3 border border-[#B76E79]/20 rounded-xl text-sm focus:outline-none focus:border-[#B76E79] bg-[#FFF8F3]"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9C6E63]">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-[#3D1F0F] text-sm mb-1.5 font-medium">পাসওয়ার্ড নিশ্চিত করুন</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C6E63]" />
                <input
                  type="password"
                  value={form.confirm}
                  onChange={e => setForm({ ...form, confirm: e.target.value })}
                  placeholder="পাসওয়ার্ড আবার লিখুন"
                  className="w-full pl-10 pr-4 py-3 border border-[#B76E79]/20 rounded-xl text-sm focus:outline-none focus:border-[#B76E79] bg-[#FFF8F3]"
                />
              </div>
              {errors.confirm && <p className="text-red-500 text-xs mt-1">{errors.confirm}</p>}
            </div>

            <button type="submit"
              className="w-full bg-[#B76E79] text-white py-3.5 rounded-full font-medium hover:bg-[#a05d6a] transition-colors mt-2">
              রেজিস্ট্রেশন করুন
            </button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-[#9C6E63] text-sm">
              ইতিমধ্যে অ্যাকাউন্ট আছে?{' '}
              <Link to="/login" className="text-[#B76E79] font-medium hover:text-[#a05d6a]">লগইন করুন</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
