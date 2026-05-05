import { motion } from 'motion/react';
import { ArrowRight, Zap, ShieldCheck, Clock } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-blue-dark/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue/10 border border-brand-blue/20 rounded-full text-xs font-bold text-brand-blue uppercase tracking-widest mb-6">
              <Zap className="w-3 h-3 fill-brand-blue" />
              Top Up Cepat, Langsung Go!
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Top Up Fast, <br />
              <span className="text-brand-blue">Go Immediately!</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
              TopGo Store provides fast, safe, and reliable game top up services for your favorite mobile games.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-brand-blue hover:bg-blue-600 transition-all rounded-2xl font-bold flex items-center justify-center gap-2 group shadow-lg shadow-brand-blue/20"
              >
                Top Up Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-6 px-4">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold">10k+</span>
                  <span className="text-xs text-gray-500 uppercase tracking-tighter">Orders</span>
                </div>
                <div className="w-px h-8 bg-gray-800" />
                <div className="flex flex-col">
                  <span className="text-2xl font-bold">4.9/5</span>
                  <span className="text-xs text-gray-500 uppercase tracking-tighter">Rating</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
          >
            {[
              { icon: Zap, title: "Instant", desc: "Automated processing" },
              { icon: ShieldCheck, title: "Secure", desc: "Legally sourced items" },
              { icon: Clock, title: "24/7", desc: "Support always online" }
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center shrink-0 border border-gray-800">
                  <feature.icon className="w-6 h-6 text-brand-blue" />
                </div>
                <div>
                  <h3 className="font-bold text-white tracking-tight">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
