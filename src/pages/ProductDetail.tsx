
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Truck, RefreshCcw, ShoppingCart, ArrowLeft, Heart, Share2, Package, Check, Info } from 'lucide-react';
import { products, Product } from '../data';
import { useStore } from '../context/StoreContext';
import { useState } from 'react';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useStore();
  const product = products.find(p => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const [isWishlist, setIsWishlist] = useState(false);

  if (!product) {
    return (
      <div className="bg-black min-h-screen pt-32 text-center text-white">
        <h1 className="text-4xl font-black italic mb-4">GEAR TIDAK DITEMUKAN</h1>
        <Link to="/produk" className="text-blue-500 font-bold uppercase italic tracking-widest hover:underline">
          Kembali ke Gear Hub
        </Link>
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-black text-white pt-24 pb-16 min-h-screen selection:bg-blue-600/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest mb-8 italic">
          <Link to="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link to="/produk" className="hover:text-white">Produk</Link>
          <span>/</span>
          <span className="text-blue-500">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery Section */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-square rounded-[40px] overflow-hidden border border-white/10 group bg-white/5"
            >
              <img 
                src={product.image} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                alt={product.name} 
              />
              {product.badge && (
                <div className="absolute top-6 left-6 bg-blue-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase italic tracking-widest shadow-xl">
                  {product.badge}
                </div>
              )}
              <button 
                onClick={() => setIsWishlist(!isWishlist)}
                className={`absolute top-6 right-6 p-4 rounded-2xl backdrop-blur-md transition-all border ${isWishlist ? 'bg-red-500 text-white border-red-500' : 'bg-black/40 text-white border-white/10 hover:bg-black/60'}`}
              >
                <Heart className={`w-6 h-6 ${isWishlist ? 'fill-current' : ''}`} />
              </button>
            </motion.div>
            
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-2xl border border-white/10 overflow-hidden bg-white/5 cursor-pointer hover:border-blue-500 transition-colors">
                  <img src={product.image} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" alt="" />
                </div>
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-blue-500 font-black italic uppercase tracking-widest text-xs border-l-2 border-blue-500 pl-3">
                  {product.brand}
                </span>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-[10px] font-black italic">{product.rating} (120+ Review)</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-4 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-end gap-4 mb-6">
                <div className="text-4xl font-black italic text-white tracking-widest font-mono">
                  Rp {product.price.toLocaleString('id-ID')}
                </div>
                {product.discountPrice && (
                  <div className="text-xl text-gray-500 line-through font-mono italic mb-1">
                    Rp {product.discountPrice.toLocaleString('id-ID')}
                  </div>
                )}
              </div>
              <p className="text-gray-400 text-lg leading-relaxed italic border-l-2 border-white/10 pl-6">
                {product.description}
              </p>
            </div>

            {/* Specifications */}
            {product.specs && (
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1 italic">{key}</div>
                    <div className="text-sm font-bold text-white uppercase italic">{value}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Buy Section */}
            <div className="bg-white/5 p-8 rounded-[40px] border border-white/10 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-xs font-black text-gray-500 uppercase tracking-widest italic">Pilih Kuantitas</div>
                  <div className="flex items-center gap-4 bg-black border border-white/10 rounded-xl p-1 w-fit">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center text-xl font-bold hover:bg-white/5 rounded-lg transition-colors"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-mono font-bold text-blue-500">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="w-10 h-10 flex items-center justify-center text-xl font-bold hover:bg-white/5 rounded-lg transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-black text-gray-500 uppercase tracking-widest italic">Stok Gear</div>
                  <div className={`text-sm font-bold italic ${product.stock < 5 ? 'text-red-500' : 'text-green-500'}`}>
                    {product.status === 'Ready' ? `${product.stock} Unit Tersedia` : product.status}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => addToCart({ ...product, quantity })}
                  disabled={product.status === 'Sold Out'}
                  className="flex-grow bg-blue-600 hover:bg-blue-700 disabled:bg-gray-800 text-white p-5 rounded-2xl font-black uppercase italic tracking-widest shadow-2xl shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  <ShoppingCart className="w-6 h-6" /> TAMBAH KERANJANG
                </button>
                <button className="bg-white/5 hover:bg-white/10 text-white p-5 rounded-2xl border border-white/10 active:scale-95 transition-all">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <ShieldCheck className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <div className="text-[10px] font-black text-white uppercase italic tracking-widest">Garansi Resmi</div>
              </div>
              <div className="text-center">
                <Truck className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <div className="text-[10px] font-black text-white uppercase italic tracking-widest">Aman & Cepat</div>
              </div>
              <div className="text-center">
                <RefreshCcw className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <div className="text-[10px] font-black text-white uppercase italic tracking-widest">7 Hari Retur</div>
              </div>
            </div>
          </div>
        </div>

        {/* Specs and Detail Tabs */}
        <div className="mt-24 border-t border-white/10 pt-16">
          <div className="flex gap-12 mb-12 overflow-x-auto pb-4 no-scrollbar">
            {['Deskripsi Pro', 'Spesifikasi', 'Review'].map(tab => (
              <button key={tab} className="text-2xl font-black uppercase italic tracking-tighter text-gray-500 hover:text-white whitespace-nowrap transition-colors relative group">
                {tab}
                <div className="absolute -bottom-2 left-0 w-0 h-1 bg-blue-600 group-hover:w-full transition-all" />
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-6 text-gray-400 italic leading-relaxed text-lg">
              <p>Produk ini merupakan standar emas bagi para gamer professional di seluruh dunia. Dirancang dengan presisi tinggi untuk memastikan performa maksimal dalam setiap sesi kompetisi gaming yang intens.</p>
              <p>Setiap detail telah diuji oleh para atlet esports ternama untuk menjamin durabilitas dan kenyamanan penggunaan jangka panjang. Dapatkan keunggulan kompetitif yang nyata dengan menggunakan gear ini.</p>
              
              <div className="bg-blue-600/10 border border-blue-500/20 p-6 rounded-3xl mt-8">
                <div className="flex items-center gap-3 mb-4 text-blue-500 font-black italic uppercase tracking-widest text-sm">
                  <Info className="w-5 h-5" /> Isi Dalam Box
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['Unit Utama Produk', 'Kabel Konektor Premium', 'Kartu Garansi 2 Tahun', 'Buku Panduan Penggunaan', 'Sticker Eksklusif Brand'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-white font-bold">
                      <Check className="w-4 h-4 text-green-500" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-xl font-black italic tracking-tighter uppercase text-white mb-6">Info Merchant</h4>
              <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center font-black text-2xl">GS</div>
                  <div>
                    <div className="text-white font-black italic tracking-tighter uppercase">Gaming Store ID</div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Official Platinum Partner</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 font-bold uppercase italic tracking-widest">Rating</span>
                    <span className="text-white font-black italic tracking-tight">4.9 / 5.0</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 font-bold uppercase italic tracking-widest">Pesanan Selesai</span>
                    <span className="text-white font-black italic tracking-tight">98%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-24">
          <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-8">Rekomendasi <span className="text-blue-500">Gear Terkait</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <Link key={p.id} to={`/produk/${p.id}`} className="bg-white/5 border border-white/10 rounded-3xl p-6 group hover:border-blue-500 transition-all">
                <div className="aspect-square rounded-2xl overflow-hidden mb-4 bg-black">
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                </div>
                <h3 className="text-white font-black italic uppercase tracking-tight mb-2 truncate">{p.name}</h3>
                <div className="text-blue-500 font-mono font-bold italic">Rp {p.price.toLocaleString('id-ID')}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
