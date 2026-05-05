import { Mail, Smartphone, MessageCircle, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';

export function ContactPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h1 className="text-5xl font-bold mb-6">Get in <span className="text-brand-blue">Touch</span></h1>
                <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                  Have questions about our service? Need help with your transaction? 
                  Our team is ready to assist you anytime.
                </p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 bg-brand-dark border border-gray-800 rounded-2xl flex items-center justify-center group-hover:border-brand-blue transition-all">
                      <Mail className="w-6 h-6 text-brand-blue" />
                    </div>
                    <div>
                      <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest">Email Us</h3>
                      <p className="text-lg font-bold">support@topgo.store</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 bg-brand-dark border border-gray-800 rounded-2xl flex items-center justify-center group-hover:border-brand-blue transition-all">
                      <Smartphone className="w-6 h-6 text-brand-blue" />
                    </div>
                    <div>
                      <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest">Follow Us</h3>
                      <p className="text-lg font-bold">@topgo_store</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 bg-brand-dark border border-gray-800 rounded-2xl flex items-center justify-center group-hover:border-brand-blue transition-all">
                      <MapPin className="w-6 h-6 text-brand-blue" />
                    </div>
                    <div>
                      <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest">Office</h3>
                      <p className="text-lg font-bold">Jakarta, Indonesia</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="bg-brand-dark border border-gray-800 p-10 rounded-[3rem] shadow-2xl relative">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-blue/10 rounded-full blur-3xl" />
              <form className="space-y-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-brand-black border border-gray-800 rounded-2xl p-4 focus:outline-none focus:border-brand-blue transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Work Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-brand-black border border-gray-800 rounded-2xl p-4 focus:outline-none focus:border-brand-blue transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="How can we help?"
                    className="w-full bg-brand-black border border-gray-800 rounded-2xl p-4 focus:outline-none focus:border-brand-blue transition-all resize-none"
                  ></textarea>
                </div>
                <button className="w-full py-5 bg-brand-blue hover:bg-blue-600 rounded-2xl font-bold transition-all shadow-xl shadow-brand-blue/20 flex items-center justify-center gap-2">
                  Send Message
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
