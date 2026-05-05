import { motion } from 'motion/react';
import { Game } from '@/src/types';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <Link to={`/topup/${game.id}`}>
      <motion.div
        whileHover={{ scale: 1.05, y: -10 }}
        whileTap={{ scale: 0.98 }}
        className="group relative bg-brand-dark rounded-3xl overflow-hidden border border-gray-800 transition-all hover:border-brand-blue/50 shadow-2xl"
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-brand-blue/0 group-hover:bg-brand-blue/10 transition-colors pointer-events-none" />
        <div className="absolute -inset-1 bg-brand-blue/0 group-hover:bg-brand-blue/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        {/* Thumbnail */}
        <div className="aspect-[4/5] relative overflow-hidden">
          <img 
            src={game.image} 
            alt={game.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-xl font-bold mb-1 tracking-tight">{game.name}</h3>
          <p className="text-sm text-gray-400 mb-4">{game.currency} Top Up</p>
          
          <div className="flex items-center gap-2 text-xs font-bold text-brand-blue uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
            Select Game <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
