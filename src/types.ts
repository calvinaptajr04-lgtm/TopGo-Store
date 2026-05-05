export type GameId = 'mlbb' | 'pubgm' | 'ff';

export interface Game {
  id: GameId;
  name: string;
  currency: string;
  image: string;
  banner: string;
}

export interface PriceOption {
  id: string;
  amount: string;
  price: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  logo: string;
}

export interface Transaction {
  id: string;
  gameId: GameId;
  userId: string;
  amount: string;
  status: 'pending' | 'success' | 'failed';
  date: string;
}
