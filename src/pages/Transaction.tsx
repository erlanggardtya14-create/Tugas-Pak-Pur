import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, Package, CheckCircle2, Clock, Search, Filter, ChevronDown, ChevronUp, Download, RefreshCcw, Truck, Ban, Loader2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

export default function Transaction() {
  const { transactions, clearCart, addToCart } = useStore();
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");

  const statusIcons = {
    'Menunggu Pembayaran': <Clock className="w-4 h-4 text-yellow-500" />,
    'Diproses': <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />,
    'Dikirim': <Truck className="w-4 h-4 text-purple-500" />,
    'Selesai': <CheckCircle2 className="w-4 h-4 text-green-500" />,
    'Dibatalkan': <Ban className="w-4 h-4 text-red-500" />
  };

  const statusColors = {
    'Menunggu Pembayaran': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    'Diproses': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    'Dikirim': 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    'Selesai': 'bg-green-500/10 text-green-500 border-green-500/20',
    'Dibatalkan': 'bg-red-500/10 text-red-500 border-red-500/20'
  };

  const filteredTransactions = transactions.filter(trx => {
    const matchesSearch = trx.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          trx.items.some(i => i.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === "Semua" || trx.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-black pt-24 pb-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <h1 className="text-4xl font-bold text-white italic uppercase tracking-tighter border-l-4 border-blue-600 pl-4">Riwayat <span className="text-blue-500">Transaksi</span></h1>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-grow sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text"
                placeholder="ID Transaksi / Gear..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-white text-sm outline-none focus:border-blue-500 italic transition-all"
              />
            </div>
            <select 
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none focus:border-blue-500 italic"
            >
              <option value="Semua" className="bg-black">Semua Status</option>
              <option value="Menunggu Pembayaran" className="bg-black">Menunggu</option>
              <option value="Diproses" className="bg-black">Diproses</option>
              <option value="Dikirim" className="bg-black">Dikirim</option>
              <option value="Selesai" className="bg-black">Selesai</option>
              <option value="Dibatalkan" className="bg-black">Dibatalkan</option>
            </select>
          </div>
        </div>
        
        <div className="space-y-6">
          {filteredTransactions.map((trx, idx) => (
            <motion.div
              key={trx.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all group"
            >
              {/* Header Card */}
              <div 
                className="p-6 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                onClick={() => setExpandedId(expandedId === trx.id ? null : trx.id)}
              >
                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-blue-500/10 rounded-2xl group-hover:scale-110 transition-transform">
                    <Package className="w-8 h-8 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-xs font-black text-gray-500 uppercase tracking-widest mb-1 italic">
                      {trx.id} • {trx.date}
                    </div>
                    <h3 className="text-lg font-bold text-white uppercase italic tracking-tight">
                      {trx.items[0].name} {trx.items.length > 1 && `+${trx.items.length - 1} Item`}
                    </h3>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase italic mt-2 border ${statusColors[trx.status]}`}>
                      {statusIcons[trx.status]}
                      {trx.status}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 w-full md:w-auto">
                  <div className="text-right flex-grow md:flex-none">
                    <div className="text-xs text-gray-500 uppercase font-black italic">Total</div>
                    <div className="text-xl font-bold text-white font-mono tracking-tighter">Rp {trx.total.toLocaleString('id-ID')}</div>
                  </div>
                  {expandedId === trx.id ? <ChevronUp className="w-6 h-6 text-gray-500" /> : <ChevronDown className="w-6 h-6 text-gray-500" />}
                </div>
              </div>

              {/* Expansion Details */}
              <AnimatePresence>
                {expandedId === trx.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-white/10 bg-black/40"
                  >
                    <div className="p-8 space-y-8">
                      {/* Products List */}
                      <div>
                        <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4 italic">Daftar Gear</h4>
                        <div className="space-y-4">
                          {trx.items.map(item => (
                            <div key={item.id} className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/10">
                              <div className="flex gap-4">
                                <img src={item.image} className="w-12 h-12 object-cover rounded-lg" alt="" />
                                <div>
                                  <div className="text-white font-bold uppercase text-[10px] tracking-wider">{item.name}</div>
                                  <div className="text-gray-500 text-xs italic">Brand: {item.brand} • Qty: {item.quantity}</div>
                                </div>
                              </div>
                              <div className="text-white font-mono text-sm">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Info Penerima */}
                        <div className="space-y-4">
                          <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest italic">Penerima & Alamat</h4>
                          <div className="text-sm text-gray-400 space-y-1">
                            <p className="text-white font-bold uppercase">{trx.recipient.name}</p>
                            <p className="italic">{trx.recipient.phone}</p>
                            <p className="leading-relaxed">{trx.recipient.address}</p>
                            {trx.recipient.note && <p className="text-blue-500 text-xs border-l-2 border-blue-500 pl-2 mt-2 italic">Note: {trx.recipient.note}</p>}
                          </div>
                        </div>

                        {/* Payment Info */}
                        <div className="space-y-4">
                          <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest italic">Pembayaran</h4>
                          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-gray-500 text-xs uppercase font-black italic">Metode</span>
                              <span className="text-white font-bold uppercase italic">{trx.paymentMethod}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-500 text-xs uppercase font-black italic">Status</span>
                              <span className="text-green-500 font-bold uppercase italic">LUNAS</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-4 pt-4">
                        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl text-sm font-bold transition-all transform active:scale-95 italic">
                          <Download className="w-4 h-4" /> INVOICE PDF
                        </button>
                        <button 
                          onClick={() => {
                            clearCart();
                            trx.items.forEach(item => addToCart(item));
                            navigate('/checkout');
                          }}
                          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-6 py-2 rounded-xl text-sm font-bold border border-white/10 transition-all transform active:scale-95 italic text-gray-400"
                        >
                          <RefreshCcw className="w-4 h-4" /> BELI LAGI
                        </button>
                        <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-6 py-2 rounded-xl text-sm font-bold border border-white/10 transition-all transform active:scale-95 italic text-gray-400">
                          LACAK PESANAN
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
          
          {filteredTransactions.length === 0 && (
            <div className="text-center py-32 bg-white/5 rounded-3xl border border-dashed border-white/10">
              <Package className="w-20 h-20 text-gray-700 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2 italic uppercase">OPERASI GAGAL: DATA NIHIL</h3>
              <p className="text-gray-500 italic">Kamu belum melakukan pembelian apapun. Silihkan cari gear gaming kamu!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
