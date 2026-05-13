import { Link } from 'react-router-dom';
import { ShoppingCart, LogIn, Gamepad2, Menu, X, User, LogOut, Settings } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../context/StoreContext';
import TimeDisplay from './TimeDisplay';

export default function Navbar() {
  const { cart, user, logout } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <Gamepad2 className="w-10 h-10 text-blue-500 group-hover:scale-110 transition-transform" />
              <div className="flex flex-col -space-y-1">
                <span className="text-xl font-black bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent uppercase tracking-tighter italic">
                  Gaming Store
                </span>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] pl-1">Indonesia</span>
              </div>
            </Link>

            <div className="hidden xl:block border-l border-white/10 pl-8">
              <TimeDisplay />
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link to="/" className="text-xs font-black uppercase text-gray-400 hover:text-white transition-all tracking-widest italic">Home</Link>
              <Link to="/produk" className="text-xs font-black uppercase text-gray-400 hover:text-white transition-all tracking-widest italic">Produk</Link>
              <Link to="/transaksi" className="text-xs font-black uppercase text-gray-400 hover:text-white transition-all tracking-widest italic">Transaksi</Link>
              <Link to="/admin" className="text-xs font-black uppercase text-gray-400 hover:text-blue-500 transition-all tracking-widest italic flex items-center gap-1.5">
                <Settings className="w-3 h-3" /> Admin
              </Link>
              
              <div className="flex items-center gap-4 pl-4 border-l border-white/10">
                <Link to="/produk" className="relative p-2 text-gray-400 hover:text-blue-500 transition-colors">
                  <ShoppingCart className="w-6 h-6" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-black italic">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {user ? (
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                        <User className="w-5 h-5 text-blue-500" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-white italic uppercase tracking-tighter">{user.name}</span>
                        <span className="text-[10px] font-bold text-blue-500/80 uppercase">Pro Gamer</span>
                      </div>
                    </div>
                    <button 
                      onClick={logout}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <Link to="/login" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-black uppercase italic text-sm transition-all transform hover:scale-105 shadow-xl shadow-blue-500/20">
                    <LogIn className="w-4 h-4" />
                    Login
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/produk" className="relative p-2 text-gray-400">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-black italic">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2"
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#050505]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 pt-4 pb-8 space-y-4">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-xl font-black uppercase text-gray-400 hover:text-white block italic tracking-tighter">Home</Link>
              <Link to="/produk" onClick={() => setIsOpen(false)} className="text-xl font-black uppercase text-gray-400 hover:text-white block italic tracking-tighter">Produk</Link>
              <Link to="/transaksi" onClick={() => setIsOpen(false)} className="text-xl font-black uppercase text-gray-400 hover:text-white block italic tracking-tighter">Transaksi</Link>
              
              <div className="pt-6 border-t border-white/10">
                {user ? (
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/30">
                        <User className="w-7 h-7 text-blue-500" />
                      </div>
                      <div>
                        <div className="text-lg font-black text-white italic uppercase tracking-tighter">{user.name}</div>
                        <div className="text-xs font-bold text-blue-500 uppercase">Pro Gamer Account</div>
                      </div>
                    </div>
                    <button 
                      onClick={() => { logout(); setIsOpen(false); }}
                      className="w-full bg-red-600/10 text-red-500 font-black py-4 rounded-xl uppercase italic tracking-widest text-sm"
                    >
                      LOGOUT ACCOUNT
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/login" 
                    onClick={() => setIsOpen(false)} 
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white w-full py-4 rounded-xl font-black uppercase italic tracking-widest shadow-xl shadow-blue-500/20 border border-white/20"
                  >
                    <LogIn className="w-5 h-5" />
                    LOGIN SEKARANG
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
