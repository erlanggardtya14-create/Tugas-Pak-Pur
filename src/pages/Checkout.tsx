import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, MapPin, Phone, User, CheckCircle2, QrCode, Wallet, Loader2 } from 'lucide-react';

export default function Checkout() {
  const { cart, clearCart, addTransaction, user } = useStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: '',
    note: '',
    paymentMethod: 'QRIS'
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 25000;
  const adminFee = 2500;
  const total = subtotal + shipping + adminFee;

  const handleCheckout = async (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    const newTrx = {
      id: `TRX-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      status: 'Diproses' as const,
      total,
      items: [...cart],
      recipient: {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        note: formData.note
      },
      paymentMethod: formData.paymentMethod
    };

    addTransaction(newTrx);
    setLoading(false);
    setSuccess(true);
    clearCart();

    setTimeout(() => {
      navigate('/transaksi');
    }, 3000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/5 border border-white/10 p-12 rounded-3xl text-center max-w-md"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4 italic uppercase">Pembayaran Berhasil!</h2>
          <p className="text-gray-400 mb-8 italic">Terima kasih telah berbelanja. Gear gaming kamu sedang dipersiapkan!</p>
          <div className="animate-pulse text-blue-500 font-bold flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Mengarahkan ke riwayat transaksi...
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-black pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-10 italic uppercase border-l-4 border-blue-600 pl-4 tracking-tighter">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Checkout */}
          <div className="lg:col-span-2 space-y-8">
            <form onSubmit={handleCheckout} className="space-y-8">
              {/* Alamat Pengiriman */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <h3 className="flex items-center gap-3 text-xl font-bold text-white mb-8 italic uppercase tracking-wider">
                  <MapPin className="w-6 h-6 text-blue-500" />
                  Informasi Pengiriman
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Nama Penerima</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input 
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl py-3 pl-12 text-white/90 focus:border-blue-500 outline-none transition-all"
                        placeholder="Nama Lengkap"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Nomor WhatsApp</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input 
                        required
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl py-3 pl-12 text-white/90 focus:border-blue-500 outline-none transition-all"
                        placeholder="0812xxxxxx"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Alamat Lengkap</label>
                    <textarea 
                      required
                      value={formData.address}
                      onChange={e => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-black border border-white/10 rounded-xl py-3 px-4 text-white/90 focus:border-blue-500 outline-none transition-all h-32"
                      placeholder="Jl. Gaming No. 1, Kota Komputer..."
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Catatan Pesanan (Opsional)</label>
                    <input 
                      value={formData.note}
                      onChange={e => setFormData({ ...formData, note: e.target.value })}
                      className="w-full bg-black border border-white/10 rounded-xl py-3 px-4 text-white/90 focus:border-blue-500 outline-none transition-all italic"
                      placeholder="Warna Hitam, packing kayu..."
                    />
                  </div>
                </div>
              </div>

              {/* Metode Pembayaran */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <h3 className="flex items-center gap-3 text-xl font-bold text-white mb-8 italic uppercase tracking-wider">
                  <CreditCard className="w-6 h-6 text-blue-500" />
                  Metode Pembayaran
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { id: 'QRIS', icon: <QrCode />, name: 'QRIS' },
                    { id: 'DANA', icon: <Wallet />, name: 'DANA' },
                    { id: 'GoPay', icon: <Wallet />, name: 'GoPay' },
                    { id: 'Transfer', icon: <CreditCard />, name: 'Transfer' }
                  ].map(method => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentMethod: method.id })}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                        formData.paymentMethod === method.id 
                          ? 'border-blue-500 bg-blue-500/10 text-white' 
                          : 'border-white/10 bg-black text-gray-500 hover:border-white/20'
                      }`}
                    >
                      <span className="mb-2">{method.icon}</span>
                      <span className="text-xs font-bold uppercase tracking-tighter">{method.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button 
                disabled={loading || cart.length === 0}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-800 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all transform active:scale-95 shadow-2xl shadow-blue-500/20 text-xl italic"
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'KONFIRMASI & BAYAR SEKARANG'}
              </button>
            </form>
          </div>

          {/* Ringkasan Pembayaran */}
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sticky top-24">
              <h3 className="text-lg font-bold text-white mb-6 italic uppercase border-b border-white/10 pb-4">Ringkasan Pesanan</h3>
              <div className="space-y-4 mb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between gap-4 text-sm">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-black rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="text-white font-bold uppercase text-[10px] sm:text-xs line-clamp-1">{item.name}</div>
                        <div className="text-gray-500 italic">Qty: {item.quantity}</div>
                      </div>
                    </div>
                    <div className="text-white font-mono">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</div>
                  </div>
                ))}
              </div>

              {cart.length === 0 && (
                <div className="text-center py-8 text-gray-500 italic">Keranjang kosong</div>
              )}

              <div className="space-y-3 border-t border-white/10 pt-6">
                <div className="flex justify-between text-gray-400 text-sm">
                  <span>Subtotal</span>
                  <span className="font-mono text-white">Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-gray-400 text-sm">
                  <span className="flex items-center gap-2 italic">
                    <Truck className="w-3 h-3" /> Ongkir (Prioritas)
                  </span>
                  <span className="font-mono text-white">Rp {shipping.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-gray-400 text-sm">
                  <span className="italic">Biaya Layanan</span>
                  <span className="font-mono text-white">Rp {adminFee.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-white pt-4 border-t border-white/20 mt-4 tracking-tighter">
                  <span className="italic">TOTAL AKHIR</span>
                  <span className="font-mono text-blue-500">Rp {total.toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
