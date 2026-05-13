
import { motion } from 'motion/react';
import { Gamepad2, Loader2, Cpu, Zap, Wifi } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0.2)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black,transparent)]" />
      
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div
          animate={{ 
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mb-12 relative"
        >
          <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full animate-pulse" />
          <div className="relative p-6 bg-white/5 border border-white/10 rounded-[40px] backdrop-blur-xl">
            <Gamepad2 className="w-16 h-16 text-blue-500" />
          </div>
        </motion.div>
        
        <div className="text-center relative">
          <div className="flex items-center justify-center gap-3 mb-2">
            <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,1)]" />
            <h2 className="text-3xl font-black text-white italic uppercase tracking-[0.4em]">
              GAMING <span className="text-blue-500">HUB</span>
            </h2>
          </div>
          <div className="text-[10px] font-black text-gray-500 uppercase tracking-[0.8em] italic ml-2">INDONESIA</div>
        </div>

        <div className="mt-16 w-64">
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <div className="mt-4 flex justify-between px-1">
            <div className="flex items-center gap-2 text-gray-600">
              <Cpu className="w-3 h-3" />
              <span className="text-[8px] font-black uppercase italic tracking-widest">Optimizing</span>
            </div>
            <div className="flex items-center gap-2 text-blue-500/50">
              <Loader2 className="w-3 h-3 animate-spin" />
              <span className="text-[8px] font-black uppercase italic tracking-widest animate-pulse">Syncing...</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Decorative Technical Icons */}
      <div className="absolute bottom-12 flex gap-12 text-white/5">
        <Zap className="w-8 h-8" />
        <Wifi className="w-8 h-8" />
        <Gamepad2 className="w-8 h-8" />
      </div>
    </div>
  );
}
