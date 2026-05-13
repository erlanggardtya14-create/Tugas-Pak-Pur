import { Facebook, Twitter, Instagram, Youtube, Gamepad2, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10 pt-20 pb-10 overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-600/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-600 rounded-xl">
                <Gamepad2 className="w-8 h-8 text-white" />
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-xl font-black text-white italic uppercase tracking-tighter">Gaming Store</span>
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.4em] pl-1">Indonesia</span>
              </div>
            </div>
            <p className="text-gray-500 italic text-sm leading-relaxed mb-8">
              Pusat gear gaming pro-grade terlengkap di Indonesia. Kami memberdayakan para atlet esports dengan teknologi terbaik untuk kemenangan mutlak.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="p-3 bg-white/5 border border-white/10 rounded-2xl text-gray-400 hover:text-blue-500 hover:border-blue-500 transition-all transform hover:-translate-y-1">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-[0.3em] mb-8 italic border-l-2 border-blue-500 pl-4">Tactical Navigation</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-500 hover:text-white transition-colors text-sm font-bold italic uppercase tracking-widest flex items-center gap-2 group">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-all" /> Home Hub
              </Link></li>
              <li><Link to="/produk" className="text-gray-500 hover:text-white transition-colors text-sm font-bold italic uppercase tracking-widest flex items-center gap-2 group">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-all" /> Weaponry Shop
              </Link></li>
              <li><Link to="/transaksi" className="text-gray-500 hover:text-white transition-colors text-sm font-bold italic uppercase tracking-widest flex items-center gap-2 group">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-all" /> Combat Records
              </Link></li>
              <li><Link to="/admin" className="text-gray-500 hover:text-white transition-colors text-sm font-bold italic uppercase tracking-widest flex items-center gap-2 group">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-all" /> Admin Terminal
              </Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-[0.3em] mb-8 italic border-l-2 border-blue-500 pl-4">Base Operations</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-xl text-blue-500"><MapPin className="w-4 h-4" /></div>
                <div>
                  <div className="text-[10px] font-black text-gray-500 uppercase italic">Headquarters</div>
                  <div className="text-sm text-gray-400 font-bold italic uppercase">Sudirman Tech Grid, Jakarta</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-xl text-blue-500"><Phone className="w-4 h-4" /></div>
                <div>
                  <div className="text-[10px] font-black text-gray-500 uppercase italic">Combat Support</div>
                  <div className="text-sm text-gray-400 font-bold italic">0800-GAMING-99</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-xl text-blue-500"><Mail className="w-4 h-4" /></div>
                <div>
                  <div className="text-[10px] font-black text-gray-500 uppercase italic">Orders & Info</div>
                  <div className="text-sm text-gray-400 font-bold italic text-lowercase">ops@gamingstore.id</div>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 rounded-[40px]">
            <h3 className="text-xs font-black text-white uppercase tracking-[0.3em] mb-4 italic">Security Verified</h3>
            <p className="text-[10px] text-gray-500 font-bold uppercase italic tracking-widest leading-relaxed mb-6">
              Seluruh transaksi di dalam terminal ini dienkripsi dengan standar militer untuk keamanan total.
            </p>
            <div className="flex items-center gap-4 border-t border-white/10 pt-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => <div key={i} className="w-10 h-6 bg-white/10 rounded-md border border-black" />)}
              </div>
              <span className="text-[10px] font-black text-blue-500 italic uppercase">Trusted Payments</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] italic">
          <p>&copy; {new Date().getFullYear()} Gaming Store Indonesia. All units operational.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Protocal</a>
            <a href="#" className="hover:text-white transition-colors">Combat Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
