import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Mail, Lock, User, UserPlus, Phone, Loader2, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Register() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Konfirmasi password tidak cocok!");
      setLoading(false);
      return;
    }

    if (formData.password.length < 8) {
      setError("Password minimal 8 karakter!");
      setLoading(false);
      return;
    }

    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 2000));

    login({
      name: formData.name,
      username: formData.username,
      email: formData.email,
      phone: formData.phone
    });

    navigate('/');
    setLoading(false);
  };

  return (
    <div className="bg-black min-h-screen flex items-center justify-center p-4 py-20">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-xl"
      >
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
            <Gamepad2 className="w-10 h-10 text-blue-500 group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent italic uppercase tracking-tighter">
              Gaming Store
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-white uppercase italic tracking-tight">Buat Akun Baru</h1>
          <p className="text-gray-500 italic mt-2">Daftar sekarang untuk mendapatkan akses ke gear eksklusif.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 px-4 py-3 rounded-xl text-sm italic">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest pl-1">Nama Lengkap</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Genji Shimada"
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-blue-500 outline-none transition-all italic"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest pl-1">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  required
                  type="text" 
                  value={formData.username}
                  onChange={e => setFormData({ ...formData, username: e.target.value })}
                  placeholder="pro_genji"
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-blue-500 outline-none transition-all italic"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest pl-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="reaper@overwatch.com"
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-blue-500 outline-none transition-all italic"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest pl-1">Nomor HP</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="0812345678"
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-blue-500 outline-none transition-all italic"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest pl-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  required
                  type={showPassword ? "text" : "password"} 
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-12 pr-12 text-white focus:border-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2 relative">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest pl-1">Konfirmasi Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  required
                  type={showPassword ? "text" : "password"} 
                  value={formData.confirmPassword}
                  onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-12 pr-12 text-white focus:border-blue-500 outline-none transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 text-sm pt-4">
            <input type="checkbox" className="mt-1 rounded border-white/10 bg-black text-blue-600 outline-none" required />
            <span className="text-gray-400 italic">
              Saya setuju dengan <a href="#" className="text-blue-500 hover:underline font-bold">Syarat & Ketentuan</a> serta Kebijakan Privasi Gaming Store Indonesia.
            </span>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-800 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-2 transition-all transform active:scale-95 shadow-2xl shadow-blue-500/20 italic tracking-widest text-lg"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><UserPlus className="w-6 h-6" /> KONFIRMASI DAFTAR AKUN</>}
          </button>
        </form>

        <p className="text-center mt-10 text-gray-500 text-sm italic">
          Sudah punya akun? <Link to="/login" className="text-white font-black hover:text-blue-400 underline decoration-blue-500 underline-offset-4">Masuk ke Sini</Link>
        </p>
      </motion.div>
    </div>
  );
}
