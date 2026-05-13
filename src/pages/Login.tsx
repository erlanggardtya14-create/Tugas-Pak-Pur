import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, Mail, Lock, LogIn, Loader2, Eye, EyeOff, ShieldCheck, Zap, Trophy, Twitter, Github, Chrome } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Login() {
  const { login, user } = useStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate Auth Delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (formData.username && formData.password.length >= 6) {
      login({
        name: "Pro Gamer",
        username: formData.username,
        email: `${formData.username}@gamemail.com`,
        phone: "08123456789"
      });
      navigate('/');
    } else {
      setError("Username atau Password tidak valid. Pastikan data sudah benar.");
    }
    setLoading(false);
  };

  return (
    <div className="bg-black min-h-screen flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-blue-500/30">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 -left-20 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-white/5 border border-white/10 rounded-[40px] overflow-hidden backdrop-blur-2xl shadow-2xl relative z-10"
      >
        {/* Left Side: Aesthetic Promotion */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-blue-600/20 via-black to-black border-r border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-600/5 mix-blend-overlay" />
          
          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-3 mb-12 group">
              <div className="p-3 bg-blue-600 rounded-2xl group-hover:rotate-12 transition-transform duration-500">
                <Gamepad2 className="w-8 h-8 text-white" />
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-2xl font-black text-white italic uppercase tracking-tighter">Gaming Store</span>
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.4em] pl-1">Indonesia</span>
              </div>
            </Link>

            <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-tight mb-6">
              Unlock Your <br />
              <span className="text-blue-500">Pro Statistics</span>
            </h2>
            <p className="text-gray-400 italic text-sm leading-relaxed mb-8 max-w-xs">
              Bergabunglah dengan komunitas pro-gamer terbesar dan dapatkan akses eksklusif ke gear kelas dunia.
            </p>

            <div className="space-y-4">
              {[
                { icon: <ShieldCheck className="w-4 h-4" />, text: "Official Warranty Tracking" },
                { icon: <Zap className="w-4 h-4" />, text: "Instant Flash Sale Access" },
                { icon: <Trophy className="w-4 h-4" />, text: "Member Loyalty Bonus" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest italic group pointer-events-none">
                  <div className="p-1.5 bg-white/5 rounded-lg text-blue-500 group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-12 bg-white/5 p-6 rounded-[30px] border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full bg-blue-600 border border-black" />)}
              </div>
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Join 25K+ Members</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="text-center md:text-left mb-10">
            <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter italic">Combat <span className="text-blue-500">Login</span></h1>
            <p className="text-gray-500 text-xs font-bold mt-2 uppercase tracking-widest italic">Identity Verification Required</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-red-500/10 border border-red-500/20 text-red-500 px-5 py-4 rounded-2xl text-xs flex items-center gap-2 font-bold italic"
                >
                  <div className="w-1 h-4 bg-red-500 rounded-full" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest pl-1 italic">Username or Gamertag</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  required
                  type="text" 
                  value={formData.username}
                  onChange={e => setFormData({ ...formData, username: e.target.value })}
                  placeholder="e.g. AceKiller99"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-5 text-white focus:border-blue-500/50 outline-none transition-all italic text-sm placeholder:text-gray-600 focus:bg-white/[0.07]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest pl-1 italic">Encryption Key (Password)</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  required
                  type={showPassword ? "text" : "password"} 
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-14 text-white focus:border-blue-500/50 outline-none transition-all text-sm placeholder:text-gray-600 focus:bg-white/[0.07]"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] mb-2 px-1">
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer italic font-bold uppercase tracking-widest hover:text-white transition-colors">
                <input type="checkbox" className="w-4 h-4 rounded-lg bg-white/5 border-white/10 text-blue-600 outline-none focus:ring-0 transition-all" />
                Stay Logged In
              </label>
              <Link to="#" className="text-blue-500 hover:text-blue-400 font-black italic uppercase tracking-widest group">
                Recover ID <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-1">→</span>
              </Link>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="group w-full relative h-[60px] bg-blue-600 hover:bg-blue-700 disabled:bg-gray-800 text-white font-black rounded-2xl overflow-hidden transition-all transform active:scale-[0.98] shadow-2xl shadow-blue-500/20 italic tracking-widest"
            >
              <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <div className="relative z-10 flex items-center justify-center gap-3">
                {loading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    <LogIn className="w-6 h-6" /> START AUTHENTICATION
                  </>
                )}
              </div>
            </button>
          </form>

          {/* Social Logins */}
          <div className="mt-8">
            <div className="relative flex items-center justify-center mb-8">
              <div className="absolute border-t border-white/10 w-full" />
              <span className="relative z-10 bg-black md:bg-transparent px-4 text-[10px] font-black text-gray-600 uppercase tracking-widest italic backdrop-blur-md">
                Or Connect With
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <button className="flex items-center justify-center p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
                <Github className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </button>
              <button className="flex items-center justify-center p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
                <Chrome className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
              </button>
              <button className="flex items-center justify-center p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
              </button>
            </div>
          </div>

          <p className="text-center mt-12 text-gray-500 text-[10px] font-black uppercase tracking-widest italic">
            New Cadet? <Link to="/register" className="text-white hover:text-blue-500 transition-colors underline decoration-blue-500 underline-offset-8">Create New Profile</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
