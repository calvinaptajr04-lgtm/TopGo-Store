import { useState } from 'react';
import { Search, Loader2, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export function TransactionsPage() {
  const [tid, setTid] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tid.trim()) return;

    setLoading(true);
    setResult(null);

    // Simulate lookup
    setTimeout(() => {
      setLoading(false);
      // Mock data based on input
      if (tid.toLowerCase().includes('fail')) {
        setResult({ id: tid.toUpperCase(), status: 'failed', game: 'PUBG Mobile', amount: '325 UC', date: '2024-05-20 14:30' });
      } else if (tid.toLowerCase().includes('pend')) {
        setResult({ id: tid.toUpperCase(), status: 'pending', game: 'Free Fire', amount: '720 Diamonds', date: '2024-05-20 15:10' });
      } else {
        setResult({ id: tid.toUpperCase(), status: 'success', game: 'Mobile Legends', amount: '86 Diamonds', date: '2024-05-20 12:45' });
      }
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 min-h-[80vh]">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Check <span className="text-brand-blue">Transactions</span></h1>
          <p className="text-gray-400 leading-relaxed">
            Enter your Transaction ID to check your top-up status in real-time. 
            All processes are automated.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <form onSubmit={handleSearch} className="mb-10">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-gray-500 group-focus-within:text-brand-blue transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Enter Transaction ID (e.g. TG-12345)"
                className="w-full bg-brand-dark border-2 border-gray-800 rounded-[2rem] py-5 px-14 text-lg focus:outline-none focus:border-brand-blue transition-all glow-blue-hover"
                value={tid}
                onChange={(e) => setTid(e.target.value)}
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand-blue hover:bg-blue-600 p-3 rounded-full transition-all disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-[10px] text-gray-600 mt-4 uppercase tracking-[0.2em] text-center">
              Hint: use IDs containing "fail" or "pend" for demo states
            </p>
          </form>

          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-brand-dark border border-gray-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
              >
                {/* Status Indicator Bar */}
                <div className={cn(
                  "absolute top-0 left-0 h-1.5 w-full",
                  result.status === 'success' ? 'bg-green-500' : 
                  result.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                )} />

                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Order Details</h3>
                    <div className="text-xl font-bold tracking-tight">{result.id}</div>
                  </div>
                  <div className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2",
                    result.status === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                    result.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : 
                    'bg-red-500/10 text-red-500 border border-red-500/20'
                  )}>
                    {result.status === 'success' && <CheckCircle2 className="w-4 h-4" />}
                    {result.status === 'pending' && <Clock className="w-4 h-4" />}
                    {result.status === 'failed' && <XCircle className="w-4 h-4" />}
                    {result.status.toUpperCase()}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center py-4 border-b border-gray-800">
                    <span className="text-gray-400 text-sm">Game Name</span>
                    <span className="font-bold">{result.game}</span>
                  </div>
                  <div className="flex justify-between items-center py-4 border-b border-gray-800">
                    <span className="text-gray-400 text-sm">Items Amount</span>
                    <span className="font-bold text-brand-blue">{result.amount}</span>
                  </div>
                  <div className="flex justify-between items-center py-4 border-b border-gray-800">
                    <span className="text-gray-400 text-sm">Transaction Date</span>
                    <span className="font-bold text-gray-300">{result.date}</span>
                  </div>
                </div>

                <div className="mt-8 pt-6">
                  <button className="w-full py-4 border-2 border-gray-800 rounded-2xl text-sm font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Problem with Order?
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
