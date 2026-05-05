import { GameCard } from './GameCard';
import { GAMES } from '@/src/constants';

export function GameList() {
  return (
    <section id="games" className="py-20 bg-brand-black relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your <span className="text-brand-blue underline decoration-brand-blue/30 underline-offset-8">Games</span></h2>
            <p className="text-gray-500 max-w-md">Pick a game to start your transaction with fast and easy processing.</p>
          </div>
          <div className="flex gap-2">
            <span className="px-4 py-2 bg-brand-blue/10 text-brand-blue text-xs font-bold rounded-lg border border-brand-blue/20">All Games</span>
            <span className="px-4 py-2 bg-gray-900 text-gray-500 text-xs font-bold rounded-lg border border-gray-800 cursor-not-allowed">Coming Soon</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {GAMES.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </section>
  );
}
