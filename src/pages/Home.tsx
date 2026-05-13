
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Tag, Zap, Star, Monitor, MousePointer2, Keyboard, Headset, Trophy, Users, Globe, Cpu, Smartphone, Gamepad as GamepadIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data';

const featuredProducts = products.slice(0, 3);
const brands = ["Logitech", "Razer", "ASUS ROG", "SteelSeries", "Corsair", "NVIDIA", "Intel", "AMD", "Sony", "Xbox"];

export default function Home() {
  const features = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-blue-500" />,
      title: "Garansi Resmi Gear",
      desc: "Setiap gear yang kami jual 100% original dari brand ternama dengan sistem garansi resmi terintegrasi."
    },
    {
      icon: <Tag className="w-10 h-10 text-purple-500" />,
      title: "Real-Time Pricing",
      desc: "Simulasi harga pasaran terkini untuk memastikan kamu mendapatkan penawaran paling kompetitif di Indonesia."
    },
    {
      icon: <Zap className="w-10 h-10 text-yellow-500" />,
      title: "Instant Delivery",
      desc: "Layanan logistik prioritas untuk memastikan senjata gaming kamu sampai di markas tepat waktu."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-black text-white selection:bg-blue-600/30 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] md:h-screen flex items-center justify-center overflow-hidden px-4 py-20 md:py-0">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3] 
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-1/4 -left-20 w-64 h-64 md:w-96 md:h-96 bg-blue-600/20 rounded-full blur-[80px] md:blur-[120px]" 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.4, 0.2] 
            }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
            className="absolute bottom-1/4 -right-20 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-purple-600/20 rounded-full blur-[100px] md:blur-[150px]" 
          />
          
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2070" 
            alt="Gaming Setup" 
            className="w-full h-full object-cover opacity-20 md:opacity-30 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 mb-6 border border-blue-500/30 bg-blue-500/10 rounded-full text-blue-400 text-[10px] md:text-xs font-black uppercase tracking-[0.4em] italic"
          >
            Ultimate Gear Hub Indonesia
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase italic leading-tight"
          >
            Level Up Your <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 bg-clip-text text-transparent">Performance</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed border-l-2 border-white/10 pl-6 italic px-4 md:px-0"
          >
            Toko perlengkapan gaming modern dengan kurasi produk profesional untuk para juara esports Indonesia.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 px-6 md:px-0"
          >
            <Link 
              to="/produk" 
              className="w-full sm:w-auto group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl text-lg font-black uppercase italic transition-all shadow-2xl shadow-blue-500/20 transform hover:-translate-y-1"
            >
              Eksplor Gear <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link 
              to="/admin" 
              className="w-full sm:w-auto px-10 py-5 rounded-2xl text-lg font-black uppercase italic border border-white/10 hover:bg-white/5 transition-all text-center"
            >
              Console Admin
            </Link>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 hidden md:block"
        >
          <div className="w-6 h-10 border-2 border-white/10 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-blue-500 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Brands Slider */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
      <section className="py-12 border-y border-white/5 bg-black/50 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...brands, ...brands].map((brand, i) => (
            <span key={i} className="text-xl md:text-3xl font-black text-gray-800 uppercase italic mx-8 md:mx-12 tracking-tighter hover:text-blue-500/50 transition-colors cursor-default">
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* Categories Bento Grid */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
          >
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-4">
                Pilih <span className="text-blue-500">Divisi</span> Gear Kamu
              </h2>
              <p className="text-gray-500 italic">Temukan gear yang dirancang khusus untuk meningkatkan statistik permainan kamu.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[650px]">
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-[30px] md:rounded-[40px] border border-white/10 h-[400px] md:h-full"
            >
              <img src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="bg-blue-600/20 p-3 rounded-2xl border border-blue-500/30 w-fit mb-6">
                  <Monitor className="w-10 h-10 text-blue-500" />
                </div>
                <h3 className="text-3xl md:text-4xl font-black uppercase italic text-white mb-2 tracking-tighter">Gaming Machines</h3>
                <p className="text-gray-400 italic mb-6 text-sm">Laptops, Consoles & PC Desktop Extreme.</p>
                <Link to="/produk" className="inline-flex items-center gap-3 bg-white text-black px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all transform hover:scale-105">
                  Explore Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
            
            <div className="md:col-span-2 relative group overflow-hidden rounded-[30px] md:rounded-[40px] border border-white/10 h-[250px] md:h-full">
              <img src="https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <Keyboard className="w-8 h-8 text-purple-500 mb-2" />
                <h3 className="text-2xl font-black uppercase italic text-white tracking-tighter">Peripherals</h3>
                <Link to="/produk" className="text-blue-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest mt-1 block italic underline decoration-2 underline-offset-4">Browse Collection</Link>
              </div>
            </div>

            <div className="md:col-span-1 relative group overflow-hidden rounded-[30px] md:rounded-[40px] border border-white/10 h-[200px] md:h-full">
              <img src="https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <Cpu className="w-8 h-8 text-yellow-500 mb-2" />
                <h3 className="text-xl font-black uppercase italic text-white tracking-tighter leading-tight">Components</h3>
              </div>
            </div>

            <div className="md:col-span-1 border border-white/10 rounded-[30px] md:rounded-[40px] bg-white/5 p-8 flex flex-col justify-between group hover:border-blue-500/50 transition-all cursor-pointer relative overflow-hidden h-[250px] md:h-full">
              <div className="absolute top-0 right-0 p-8 hidden md:block">
                <ArrowRight className="w-10 h-10 text-gray-800 -rotate-45 group-hover:rotate-0 transition-transform" />
              </div>
              <div>
                <Smartphone className="w-10 h-10 text-green-500 mb-4" />
                <h3 className="text-2xl font-black uppercase italic text-white tracking-tighter leading-tight mb-2">Digital Items</h3>
                <p className="text-gray-500 text-xs italic font-bold uppercase tracking-widest">Top-up & Vouchers</p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-[10px] font-black text-blue-500 italic uppercase">
                Instant Delivery Available
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Gear Section */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-4">
              Best <span className="text-blue-500">Sellers</span> Hub
            </h2>
            <p className="text-gray-500 italic max-w-lg mx-auto">Gear yang paling banyak digunakan oleh para pro player di Indonesia saat ini.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {featuredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                className="bg-white/5 border border-white/10 rounded-[40px] overflow-hidden group hover:border-blue-500/50 transition-all shadow-2xl hover:shadow-blue-500/10 flex flex-col"
              >
                <div className="relative h-64 md:h-72 overflow-hidden bg-black">
                  <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" alt="" />
                  <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-white text-sm font-black italic">{product.rating}</span>
                  </div>
                  {product.badge && (
                    <div className="absolute top-6 left-6 bg-blue-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase italic tracking-widest">
                      {product.badge}
                    </div>
                  )}
                </div>
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2 font-bold italic">
                    {product.brand} • {product.category}
                  </div>
                  <Link to={`/produk/${product.id}`}>
                    <h3 className="text-xl md:text-2xl font-black uppercase italic text-white mb-4 truncate tracking-tight group-hover:text-blue-500 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl md:text-2xl font-black text-white font-mono tracking-tighter italic">
                      Rp {product.price.toLocaleString('id-ID')}
                    </span>
                    <Link to={`/produk/${product.id}`} className="p-3 md:p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-blue-600 hover:border-blue-500 transition-all transform hover:rotate-12">
                      <ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-20 text-center">
            <Link to="/produk" className="inline-flex items-center gap-4 text-gray-400 hover:text-white transition-all text-[10px] md:text-sm font-black uppercase italic tracking-[0.2em] md:tracking-[0.4em]">
              View All Weapons <div className="w-8 md:w-12 h-[1px] bg-blue-500" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-[30px] md:rounded-[50px] hover:bg-white/10 transition-all cursor-default group text-center border-b-4 border-b-transparent hover:border-b-blue-600"
              >
                <div className="mb-6 md:mb-8 p-6 bg-black rounded-3xl inline-block group-hover:scale-110 group-hover:shadow-[0_0_50px_-12px_rgba(59,130,246,0.5)] transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-black uppercase italic mb-4 tracking-tighter">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed italic text-sm md:text-base">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 border-y border-white/5 bg-gradient-to-b from-[#050505] to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              <Trophy className="w-6 h-6 md:w-8 md:h-8 text-yellow-500 mx-auto mb-4" />
              <div className="text-2xl md:text-4xl font-black italic tracking-tighter">1500+</div>
              <div className="text-gray-500 text-[8px] md:text-xs font-bold uppercase tracking-widest mt-1 italic">Pro Players Armed</div>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <Users className="w-6 h-6 md:w-8 md:h-8 text-blue-500 mx-auto mb-4" />
              <div className="text-2xl md:text-4xl font-black italic tracking-tighter">25K+</div>
              <div className="text-gray-500 text-[8px] md:text-xs font-bold uppercase tracking-widest mt-1 italic">Verified Accounts</div>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <Monitor className="w-6 h-6 md:w-8 md:h-8 text-purple-500 mx-auto mb-4" />
              <div className="text-2xl md:text-4xl font-black italic tracking-tighter">1200+</div>
              <div className="text-gray-500 text-[8px] md:text-xs font-bold uppercase tracking-widest mt-1 italic">Gear SKUs</div>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <Globe className="w-6 h-6 md:w-8 md:h-8 text-green-500 mx-auto mb-4" />
              <div className="text-2xl md:text-4xl font-black italic tracking-tighter">24/7</div>
              <div className="text-gray-500 text-[8px] md:text-xs font-bold uppercase tracking-widest mt-1 italic">Combat Support</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 md:py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 blur-[200px]" />
        <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block p-4 bg-white/5 rounded-3xl border border-white/10 mb-8 backdrop-blur-xl"
          >
            <GamepadIcon className="w-10 h-10 md:w-12 md:h-12 text-white" />
          </motion.div>
          <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter mb-6 px-4">
            JOIN THE <span className="text-blue-500">RESISTANCE</span>
          </h2>
          <p className="text-gray-400 mb-12 italic text-base md:text-xl max-w-2xl mx-auto px-6">Dapatkan notifikasi drop gear limited edition dan akses awal ke flash sale gear gaming impian kamu.</p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-3xl mx-auto px-6 md:px-0" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Masukan email pro kamu..." 
              className="flex-grow bg-white/5 border border-white/10 rounded-2xl px-6 md:px-8 py-4 md:py-5 outline-none focus:border-blue-500 transition-all italic text-white text-base md:text-lg"
            />
            <button className="bg-blue-600 text-white font-black uppercase italic px-10 md:px-12 py-4 md:py-5 rounded-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/20 text-base md:text-lg tracking-widest">
              DEPLOY INFO
            </button>
          </form>
          <p className="text-gray-600 text-[8px] md:text-[10px] mt-8 font-black uppercase tracking-[0.2em] md:tracking-[0.4em] italic">No spam. Only high-performance updates.</p>
        </div>
      </section>
    </div>
  );
}
