import { Hero } from '@/src/components/home/Hero';
import { GameList } from '@/src/components/home/GameList';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Headphones } from 'lucide-react';

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      
      {/* Stats Section */}
      <section className="py-12 border-y border-gray-900 bg-brand-dark/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <Zap className="w-10 h-10 text-brand-blue mb-4" />
              <div className="text-3xl font-bold mb-1">Fast Delivery</div>
              <p className="text-sm text-gray-500 uppercase tracking-widest">Under 5 Minutes</p>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-10 h-10 text-brand-blue mb-4" />
              <div className="text-3xl font-bold mb-1">Safe & Reliable</div>
              <p className="text-sm text-gray-500 uppercase tracking-widest">100% Legitimate</p>
            </div>
            <div className="flex flex-col items-center">
              <Headphones className="w-10 h-10 text-brand-blue mb-4" />
              <div className="text-3xl font-bold mb-1">Customer Care</div>
              <p className="text-sm text-gray-500 uppercase tracking-widest">24/7 Professional Feedback</p>
            </div>
          </div>
        </div>
      </section>

      <GameList />

      {/* Trust Quote */}
      <section className="py-24 bg-brand-dark relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-blue/20 to-transparent" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 italic tracking-tighter max-w-4xl mx-auto">
            "Your journey matters. We provide the <span className="text-brand-blue">fuel</span> for your victory."
          </h2>
          <p className="text-gray-500 font-medium tracking-widest uppercase text-xs">TopGo Store &mdash; Professional Top Up Service</p>
        </div>
      </section>
    </motion.div>
  );
}
