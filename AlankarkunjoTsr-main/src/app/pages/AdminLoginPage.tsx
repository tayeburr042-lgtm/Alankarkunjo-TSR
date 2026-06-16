import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, Lock, User, Shield } from 'lucide-react';
import { useAdmin } from '../data/adminStore';

export function AdminLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showCreds, setShowCreds] = useState(false);
  const { adminLogin, isAdminLoggedIn } = useAdmin();
  const navigate = useNavigate();

  if (isAdminLoggedIn) {
    navigate('/admin');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = adminLogin(username, password);
    setLoading(false);
    if (result.success) {
      navigate('/admin');
    } else {
      setError(result.error || 'লগইন ব্যর্থ হয়েছে');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#3D1F0F] via-[#5a2f17] to-[#3D1F0F] flex items-center justify-center px-4 py-8"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}>

      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#B76E79]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#D4956A]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#B76E79]/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#B76E79] to-[#D4956A] flex items-center justify-center mx-auto mb-4 shadow-2xl ring-4 ring-[#B76E79]/30">
            <span className="text-white" style={{ fontSize: '2rem' }}>অ</span>
          </div>
          <h1 className="text-white mb-1" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            অলংকার কুঞ্জ - TSR
          </h1>
          <div className="inline-flex items-center gap-2 bg-[#B76E79]/20 border border-[#B76E79]/30 text-[#D4956A] px-4 py-1.5 rounded-full text-sm">
            <Shield size={14} />
            Admin Panel
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-white text-center mb-6" style={{ fontSize: '1.2rem', fontWeight: 600 }}>
            এডমিন লগইন
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white/70 text-sm mb-1.5">ইউজারনেম</label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B76E79]" />
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Admin username"
                  required
                  className="w-full pl-10 pr-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#B76E79] transition-colors text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-white/70 text-sm mb-1.5">পাসওয়ার্ড</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B76E79]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                  className="w-full pl-10 pr-12 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#B76E79] transition-colors text-sm"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500/30 text-red-300 text-sm px-4 py-3 rounded-xl">
                ❌ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#B76E79] to-[#D4956A] text-white py-4 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Shield size={18} />
                  লগইন করুন
                </>
              )}
            </button>
          </form>

          {/* Default Credentials Box */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <button
              onClick={() => setShowCreds(!showCreds)}
              className="w-full text-center text-[#D4956A]/70 text-xs hover:text-[#D4956A] transition-colors"
            >
              {showCreds ? '🔒 লগইন তথ্য লুকান' : '🔑 ডিফল্ট লগইন তথ্য দেখুন'}
            </button>
            {showCreds && (
              <div className="mt-3 bg-[#B76E79]/10 border border-[#B76E79]/20 rounded-xl p-4 text-sm">
                <p className="text-white/60 text-xs mb-2 flex items-center gap-1">
                  <Shield size={11} /> প্রথম লগইনের পর পাসওয়ার্ড পরিবর্তন করুন
                </p>
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-white/50 text-xs">ইউজারনেম:</span>
                    <button onClick={() => setUsername('RRT Creation')}
                      className="text-[#D4956A] text-xs font-mono hover:underline">RRT Creation</button>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/50 text-xs">পাসওয়ার্ড:</span>
                    <button onClick={() => setPassword('rafika890@myjan')}
                      className="text-[#D4956A] text-xs font-mono hover:underline">rafika890@myjan</button>
                  </div>
                  <button
                    onClick={() => { setUsername('RRT Creation'); setPassword('rafika890@myjan'); }}
                    className="w-full mt-2 bg-[#B76E79]/30 hover:bg-[#B76E79]/50 text-white text-xs py-2 rounded-lg transition-colors">
                    ↑ স্বয়ংক্রিয়ভাবে পূরণ করুন
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-white/30 text-xs mt-6">
          🔒 শুধুমাত্র অনুমোদিত এডমিনের জন্য
        </p>
      </div>
    </div>
  );
}
