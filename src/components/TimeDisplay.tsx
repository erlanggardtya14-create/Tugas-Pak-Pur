
import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function TimeDisplay() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = time.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const formattedTime = time.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <div className="flex flex-col items-end text-right">
      <div className="flex items-center gap-2 text-blue-500 font-black italic text-xs tracking-widest uppercase">
        <Clock className="w-3 h-3" />
        {formattedTime} WIB
      </div>
      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">
        {formattedDate}
      </div>
    </div>
  );
}
