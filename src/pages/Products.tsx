
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ShoppingCart, Star, Grid, List as ListIcon, ChevronDown, Check, Package, AlertCircle, ShoppingBag, ArrowRight, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { products as allProducts, CATEGORIES } from '../data';
import { Link } from 'react-router-dom';

export default function Products() {
  const { addToCart, cart } = useStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedParentCategory, setSelectedParentCategory] = useState("Semua");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedBrand, setSelectedBrand] = useState("Semua");
  const [sortBy, setSortBy] = useState("Terbaru");
  const [priceRange, setPriceRange] = useState(50000000); // 50jt max
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const brands = useMemo(() => ["Semua", ...new Set(allProducts.map(p => p.brand))], []);
  
  const filteredProducts = useMemo(() => {
    return allProducts
      .filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             p.brand.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesParent = selectedParentCategory === "Semua" || p.parentCategory === selectedParentCategory;
        const matchesCategory = selectedCategory === "Semua" || p.category === selectedCategory;
        const matchesBrand = selectedBrand === "Semua" || p.brand === selectedBrand;
        const matchesPrice = p.price <= priceRange;
        return matchesSearch && matchesParent && matchesCategory && matchesBrand && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === "Termurah") return a.price - b.price;
        if (sortBy === "Termahal") return b.price - a.price;
        if (sortBy === "Rating") return b.rating - a.rating;
        return b.id - a.id; // Terbaru
      });
  }, [searchTerm, selectedParentCategory, selectedCategory, selectedBrand, sortBy, priceRange]);

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Search */}
      <div className="bg-white/5 border border-white/10 p-6 rounded-[30px] backdrop-blur-xl">
        <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4 italic flex items-center gap-2">
          <Search className="w-4 h-4" /> Cari Gear
        </h3>
        <input 
          type="text" 
          placeholder="Nama Gear / Brand..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full bg-black border border-white/10 rounded-2xl py-3 px-4 text-white text-sm outline-none focus:border-blue-500 italic transition-all"
        />
      </div>

      {/* Price Filter */}
      <div className="bg-white/5 border border-white/10 p-6 rounded-[30px] backdrop-blur-xl">
        <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4 italic flex items-center gap-2">
          Filter Harga
        </h3>
        <input 
          type="range" 
          min="0" 
          max="50000000" 
          step="500000"
          value={priceRange}
          onChange={e => setPriceRange(Number(e.target.value))}
          className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-600 mb-4"
        />
        <div className="flex justify-between text-[10px] font-black text-white italic font-mono uppercase tracking-tighter">
          <span>Rp 0</span>
          <span>Rp {priceRange.toLocaleString('id-ID')}</span>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white/5 border border-white/10 p-6 rounded-[30px] backdrop-blur-xl">
        <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4 italic flex items-center gap-2">
          <Filter className="w-4 h-4" /> Kategori Utama
        </h3>
        <div className="space-y-2">
          {["Semua", "Perangkat Utama", "Periferal & Aksesoris", "Komponen Internal", "Furniture & Setup", "Produk Digital & Merchandise"].map(cat => (
            <button
              key={cat}
              onClick={() => { setSelectedParentCategory(cat); setSelectedCategory("Semua"); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase italic tracking-widest transition-all border ${selectedParentCategory === cat ? 'bg-blue-600 text-white border-blue-500' : 'text-gray-400 hover:bg-white/5 border-transparent'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="bg-white/5 border border-white/10 p-6 rounded-[30px] backdrop-blur-xl">
        <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4 italic flex items-center gap-2">
          Brand Favorit
        </h3>
        <div className="flex flex-wrap gap-2">
          {brands.map(brand => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase italic tracking-widest transition-all border ${selectedBrand === brand ? 'bg-white text-black border-white' : 'text-gray-500 border-white/10 hover:border-white/30'}`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-black pt-24 pb-16 min-h-screen selection:bg-blue-600/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="max-w-xl">
              <div className="text-blue-500 font-black italic text-xs tracking-[0.4em] uppercase mb-2 border-l-2 border-blue-500 pl-4">
                Premium Gear Hub
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-white italic uppercase tracking-tighter">
                Eksplor <span className="text-blue-500">Senjata</span> Gaming
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden p-4 bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-colors"
              >
                <Filter className="w-5 h-5" />
              </button>
              <div className="hidden sm:flex bg-white/5 p-1 rounded-2xl border border-white/10">
                 <button className="p-3 bg-blue-600 rounded-xl text-white"><Grid className="w-5 h-5" /></button>
                 <button className="p-3 text-gray-500 hover:text-white transition-colors"><ListIcon className="w-5 h-5" /></button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar (Desktop) */}
          <aside className="hidden lg:block lg:col-span-1">
            <FilterContent />
          </aside>

          {/* Products Grid */}
          <main className="lg:col-span-3">
            {/* Sorting Header */}
            <div className="bg-white/5 border border-white/10 p-4 rounded-3xl mb-8 flex flex-col sm:flex-row justify-between items-center gap-4 backdrop-blur-xl">
              <div className="text-xs font-bold text-gray-500 italic">
                Menampilkan <span className="text-white font-black">{filteredProducts.length}</span> Hasil Gear
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic">Urutkan:</span>
                <select 
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="bg-black border border-white/10 rounded-xl px-4 py-2 text-white text-xs font-bold italic outline-none focus:border-blue-500"
                >
                  <option value="Terbaru">Terbaru</option>
                  <option value="Termurah">Harga Termurah</option>
                  <option value="Termahal">Harga Termahal</option>
                  <option value="Rating">Rating Tertinggi</option>
                </select>
              </div>
            </div>

            {/* Product List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="group bg-white/5 border border-white/10 rounded-[30px] overflow-hidden hover:border-blue-500/50 transition-all flex flex-col h-full hover:shadow-2xl hover:shadow-blue-500/10"
                  >
                    <Link to={`/produk/${product.id}`} className="relative h-64 overflow-hidden bg-black">
                      <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" alt={product.name} />
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {product.badge && (
                          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase italic tracking-widest shadow-xl">
                            {product.badge}
                          </span>
                        )}
                        {product.status !== 'Ready' && (
                          <span className="bg-red-500/80 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase italic tracking-widest shadow-xl">
                            {product.status}
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 border border-white/10">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-white text-[10px] font-black italic">{product.rating}</span>
                      </div>
                    </Link>

                    <div className="p-6 flex flex-col flex-grow">
                      <div className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1 italic">
                        {product.brand} • {product.category}
                      </div>
                      <Link to={`/produk/${product.id}`}>
                        <h3 className="text-xl font-bold uppercase italic text-white mb-2 tracking-tighter truncate group-hover:text-blue-500 transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-gray-500 text-xs italic line-clamp-2 mb-6">
                        {product.description}
                      </p>
                      
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex flex-col">
                          {product.discountPrice && (
                            <span className="text-xs text-gray-500 line-through font-mono italic">
                              Rp {product.discountPrice.toLocaleString('id-ID')}
                            </span>
                          )}
                          <span className="text-xl font-black text-white font-mono tracking-tighter italic">
                            Rp {product.price.toLocaleString('id-ID')}
                          </span>
                        </div>
                        <button 
                          onClick={(e) => { e.preventDefault(); addToCart({ ...product, quantity: 1 }); }}
                          disabled={product.status === 'Sold Out'}
                          className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-blue-600 hover:border-blue-500 transition-all active:scale-90"
                        >
                          <ShoppingCart className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-32 bg-white/5 rounded-[40px] border border-dashed border-white/10">
                <div className="mb-6 p-6 bg-black rounded-3xl inline-block">
                  <Package className="w-16 h-16 text-gray-600" />
                </div>
                <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-2">GEAR TIDAK DITEMUKAN</h3>
                <p className="text-gray-500 italic max-w-sm mx-auto">Mungkin kamu harus mencoba kata kunci atau filter lain untuk menemukan senjata gaming impianmu.</p>
                <button 
                  onClick={() => { setSearchTerm(""); setSelectedCategory("Semua"); setSelectedParentCategory("Semua"); setSelectedBrand("Semua"); setPriceRange(50000000); }}
                  className="mt-8 text-blue-500 font-black uppercase italic tracking-widest text-xs hover:underline decoration-2"
                >
                  RESET SEMUA FILTER
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Floating Checkout Bar */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4"
          >
            <div className="bg-blue-600 rounded-3xl p-4 flex items-center justify-between shadow-2xl shadow-blue-500/40 text-white border border-blue-400/30 backdrop-blur-md bg-blue-600/90">
              <div className="flex items-center gap-4 pl-2">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center font-black italic">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-blue-100">Cekout Gear</div>
                  <div className="font-mono font-bold text-lg">Rp {cart.reduce((s, i) => s + i.price * i.quantity, 0).toLocaleString('id-ID')}</div>
                </div>
              </div>
              <Link to="/checkout" className="bg-white text-blue-600 px-8 py-3.5 rounded-2xl font-black italic uppercase text-xs hover:bg-gray-100 transition-all flex items-center gap-2">
                Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Filter Sheet */}
      <AnimatePresence>
        {showMobileFilters && (
          <div className="fixed inset-0 z-[100] lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowMobileFilters(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-black border-l border-white/10 p-8 overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">Filter <span className="text-blue-500">Gear</span></h3>
                <button onClick={() => setShowMobileFilters(false)} className="p-2 bg-white/5 rounded-xl"><X className="w-6 h-6 text-white" /></button>
              </div>
              <FilterContent />
              <button onClick={() => setShowMobileFilters(false)} className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl mt-8 uppercase italic tracking-widest text-sm">Terapkan Filter</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
