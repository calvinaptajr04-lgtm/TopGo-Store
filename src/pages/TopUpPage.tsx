import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { GAMES, PRICE_OPTIONS, PAYMENT_METHODS } from '@/src/constants';
import { cn } from '@/src/lib/utils';
import { ChevronRight, CreditCard, Wallet, User as UserIcon, Diamond, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { PriceOption } from '@/src/types';

export function TopUpPage() {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const game = GAMES.find(g => g.id === gameId);
  const options = gameId ? PRICE_OPTIONS[gameId] : [];

  const [userId, setUserId] = useState('');
  const [selectedOption, setSelectedOption] = useState<PriceOption | null>(null);
  const [paymentId, setPaymentId] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!game) {
      navigate('/');
    }
  }, [game, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!userId.trim()) {
      setError('Please enter your Game User ID');
      return;
    }
    if (!selectedOption) {
      setError('Please select a top up nominal');
      return;
    }
    if (!paymentId) {
      setError('Please select a payment method');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setSuccess(false);
        navigate('/transactions');
      }, 3000);
    }, 2000);
  };

  if (!game) return null;

  return (
    <div className="pt-28 pb-20">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest mb-8">
          <span>Home</span> <ChevronRight className="w-3 h-3" />
          <span>Game</span> <ChevronRight className="w-3 h-3" />
          <span className="text-brand-blue font-bold tracking-tighter">{game.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Information Section */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-brand-dark rounded-3xl border border-gray-800 overflow-hidden shadow-xl">
              <div className="h-40 relative">
                <img src={game.banner} className="w-full h-full object-cover" alt="Banner" />
                <div className="absolute inset-0 bg-brand-black/40" />
                <div className="absolute bottom-6 left-6">
                   <h1 className="text-3xl font-bold">{game.name}</h1>
                   <p className="text-sm text-gray-300">Fast transaction within minutes</p>
                </div>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center shrink-0">
                    <span className="text-brand-blue font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Input User ID</h3>
                    <p className="text-xs text-gray-500 mt-1">Make sure your ID is correct to avoid wrong delivery.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center shrink-0">
                    <span className="text-brand-blue font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Select Nominal</h3>
                    <p className="text-xs text-gray-500 mt-1">Choose the amount of {game.currency} you want.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center shrink-0">
                    <span className="text-brand-blue font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Choose Payment</h3>
                    <p className="text-xs text-gray-500 mt-1">Select your preferred payment gateway.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-brand-blue/5 border border-brand-blue/20 rounded-2xl p-6">
              <h4 className="flex items-center gap-2 font-bold mb-2">
                <AlertCircle className="w-5 h-5 text-brand-blue" />
                Customer Support
              </h4>
              <p className="text-sm text-gray-400">Our customer service is available 24/7 for any inquiries.</p>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-2 space-y-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Step 1: User ID */}
              <div className="bg-brand-dark rounded-3xl border border-gray-800 p-8 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center border border-brand-blue/20">
                    <UserIcon className="w-5 h-5 text-brand-blue" />
                  </div>
                  <h2 className="text-xl font-bold">1. Enter User ID</h2>
                </div>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Input User ID (Example: 12345678)"
                    className="w-full bg-brand-black border border-gray-800 rounded-2xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <div className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Step 2: Nominal */}
              <div className="bg-brand-dark rounded-3xl border border-gray-800 p-8 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center border border-brand-blue/20">
                    <Diamond className="w-5 h-5 text-brand-blue" />
                  </div>
                  <h2 className="text-xl font-bold">2. Select {game.currency} Nominal</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOption(opt)}
                      className={cn(
                        "p-4 rounded-2xl border transition-all text-left flex flex-col gap-1 relative overflow-hidden group",
                        selectedOption?.id === opt.id 
                          ? "bg-brand-blue/10 border-brand-blue shadow-lg shadow-brand-blue/10" 
                          : "bg-brand-black border-gray-800 hover:border-gray-600"
                      )}
                    >
                      <span className={cn("text-xs font-bold uppercase transition-colors", selectedOption?.id === opt.id ? "text-brand-blue" : "text-gray-500")}>
                        {game.currency}
                      </span>
                      <span className="font-bold text-lg">{opt.amount}</span>
                      <span className="text-xs text-gray-400">Rp {opt.price.toLocaleString('id-ID')}</span>
                      {selectedOption?.id === opt.id && (
                        <div className="absolute top-0 right-0 p-2">
                           <CheckCircle2 className="w-4 h-4 text-brand-blue" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Payment */}
              <div className="bg-brand-dark rounded-3xl border border-gray-800 p-8 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center border border-brand-blue/20">
                    <CreditCard className="w-5 h-5 text-brand-blue" />
                  </div>
                  <h2 className="text-xl font-bold">3. Select Payment Method</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentId(method.id)}
                      className={cn(
                        "p-4 rounded-2xl border transition-all flex items-center justify-between group",
                        paymentId === method.id 
                          ? "bg-brand-blue/10 border-brand-blue shadow-lg shadow-brand-blue/10" 
                          : "bg-brand-black border-gray-800 hover:border-gray-600"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-4">
                           <img src={method.logo} alt={method.name} className="h-full grayscale group-hover:grayscale-0 transition-all opacity-70 group-hover:opacity-100" />
                        </div>
                        <span className="font-bold">{method.name}</span>
                      </div>
                      {paymentId === method.id ? (
                        <CheckCircle2 className="w-5 h-5 text-brand-blue" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-gray-800" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Button */}
              <div className="flex flex-col gap-4">
                {error && (
                   <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl text-sm"
                   >
                     <AlertCircle className="w-5 h-5" />
                     {error}
                   </motion.div>
                )}
                
                <button
                  type="submit"
                  disabled={loading || success}
                  className={cn(
                    "w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-2",
                    success ? "bg-green-500 text-white" : "bg-brand-blue hover:bg-blue-600 shadow-brand-blue/20"
                  )}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Processing...
                    </>
                  ) : success ? (
                    <>
                      <CheckCircle2 className="w-6 h-6" />
                      Order Successful!
                    </>
                  ) : (
                    'Buy Now'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-brand-black/80 backdrop-blur-sm"
          >
            <div className="bg-brand-dark border border-brand-blue/50 p-10 rounded-[40px] max-w-sm w-full text-center shadow-2xl glow-blue">
               <div className="w-24 h-24 bg-brand-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-12 h-12 text-brand-blue" />
               </div>
               <h2 className="text-3xl font-bold mb-2">Order Success!</h2>
               <p className="text-gray-400 mb-8">Your transaction is being processed. You will be redirected shortly.</p>
               <div className="h-1 w-full bg-gray-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3 }}
                    className="h-full bg-brand-blue" 
                  />
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
