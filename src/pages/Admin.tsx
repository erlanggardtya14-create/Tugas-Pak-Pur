
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Edit, Trash2, LayoutDashboard, Package, Save, X, Search, TrendingUp, AlertCircle } from 'lucide-react';
import { products as initialProducts, Product } from '../data';

export default function Admin() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = (id: number) => {
    if (confirm("Hapus produk ini?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    if (editingProduct.id) {
      setProducts(products.map(p => p.id === editingProduct.id ? editingProduct as Product : p));
    } else {
      const newProduct = {
        ...editingProduct,
        id: Math.max(...products.map(p => p.id)) + 1,
        priceString: `Rp ${editingProduct.price?.toLocaleString('id-ID')}`
      } as Product;
      setProducts([...products, newProduct]);
    }
    setIsEditing(false);
    setEditingProduct(null);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-black pt-24 pb-16 min-h-screen selection:bg-blue-600/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Admin Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-600/10 rounded-2xl border border-blue-500/20">
              <LayoutDashboard className="w-8 h-8 text-blue-500" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter italic">Admin <span className="text-blue-500">Dashboard</span></h1>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">Management Console V2.0</p>
            </div>
          </div>
          
          <button 
            onClick={() => { setEditingProduct({}); setIsEditing(true); }}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-black uppercase italic transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="w-5 h-5" /> Tambah Gear Baru
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <div className="flex justify-between items-start mb-4">
              <Package className="w-6 h-6 text-blue-500" />
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <div className="text-3xl font-black text-white italic">{products.length}</div>
            <div className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">Total SKU Gear</div>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <div className="flex justify-between items-start mb-4">
              <AlertCircle className="w-6 h-6 text-yellow-500" />
            </div>
            <div className="text-3xl font-black text-white italic">{products.filter(p => p.stock < 5).length}</div>
            <div className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">Gear Stok Menipis</div>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <div className="text-3xl font-black text-white italic uppercase">{new Set(products.map(p => p.category)).size}</div>
            <div className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">Kategori Aktif</div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input 
            type="text" 
            placeholder="Cari gear berdasarkan nama atau brand..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-blue-500 outline-none transition-all italic"
          />
        </div>

        {/* Table Container */}
        <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest italic">Info Gear</th>
                  <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest italic">Kategori</th>
                  <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest italic">Harga</th>
                  <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest italic">Stok</th>
                  <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest italic">Status</th>
                  <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest italic text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredProducts.map(product => (
                  <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <img src={product.image} className="w-12 h-12 object-cover rounded-xl" alt="" />
                        <div>
                          <div className="text-white font-bold uppercase italic tracking-tight">{product.name}</div>
                          <div className="text-gray-500 text-xs font-medium uppercase tracking-widest">{product.brand}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-gray-400 font-bold uppercase italic">
                        {product.category}
                      </span>
                    </td>
                    <td className="p-6 text-white font-mono font-bold italic">
                      Rp {product.price.toLocaleString('id-ID')}
                    </td>
                    <td className="p-6">
                      <span className={`font-mono font-bold ${product.stock < 5 ? 'text-red-500' : 'text-white'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${product.status === 'Ready' ? 'bg-green-500' : product.status === 'Sold Out' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                        <span className="text-[10px] font-black text-white uppercase italic tracking-tighter">{product.status}</span>
                      </div>
                    </td>
                    <td className="p-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleEdit(product)}
                          className="p-2 bg-white/5 hover:bg-blue-600/20 text-gray-400 hover:text-blue-500 rounded-lg transition-all"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(product.id)}
                          className="p-2 bg-white/5 hover:bg-red-600/20 text-gray-400 hover:text-red-500 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Edit/Add Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl bg-black border border-white/10 p-8 rounded-[40px] shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">
                {editingProduct?.id ? 'Edit Gear' : 'Gear Baru'}
              </h2>
              <button onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-white"><X className="w-8 h-8" /></button>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1 italic">Nama Gear</label>
                  <input 
                    required
                    value={editingProduct?.name || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1 italic">Brand</label>
                  <input 
                    required
                    value={editingProduct?.brand || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, brand: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1 italic">Kategori</label>
                  <input 
                    required
                    value={editingProduct?.category || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, category: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1 italic">Harga (IDR)</label>
                  <input 
                    required
                    type="number"
                    value={editingProduct?.price || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1 italic">Stok</label>
                  <input 
                    required
                    type="number"
                    value={editingProduct?.stock || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1 italic">Status</label>
                  <select 
                    value={editingProduct?.status || 'Ready'}
                    onChange={e => setEditingProduct({ ...editingProduct, status: e.target.value as any })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500 appearance-none"
                  >
                    <option value="Ready" className="bg-black">Ready</option>
                    <option value="Pre-order" className="bg-black">Pre-order</option>
                    <option value="Sold Out" className="bg-black">Sold Out</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1 italic">Thumbnail URL</label>
                <input 
                  required
                  value={editingProduct?.image || ''}
                  onChange={e => setEditingProduct({ ...editingProduct, image: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1 italic">Deskripsi</label>
                <textarea 
                  required
                  value={editingProduct?.description || ''}
                  onChange={e => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500 h-32"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white p-5 rounded-2xl font-black uppercase italic tracking-widest shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
              >
                <Save className="w-6 h-6 inline-block mr-2" /> Simpan Perubahan Gear
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
