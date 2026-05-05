import { Game, PaymentMethod, PriceOption } from './types';

export const GAMES: Game[] = [
  {
    id: 'mlbb',
    name: 'Mobile Legends',
    currency: 'Diamond',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'pubgm',
    name: 'PUBG Mobile',
    currency: 'UC',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=2130&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=2130&auto=format&fit=crop'
  },
  {
    id: 'ff',
    name: 'Free Fire',
    currency: 'Diamond',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format&fit=crop'
  }
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'dana', name: 'DANA', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg' },
  { id: 'ovo', name: 'OVO', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Logo_ovo_purple.svg' },
  { id: 'gopay', name: 'GoPay', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Gopay_logo.svg' },
  { id: 'qris', name: 'QRIS', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_QRIS.svg' }
];

export const PRICE_OPTIONS: Record<string, PriceOption[]> = {
  mlbb: [
    { id: 'ml1', amount: '86 Diamonds', price: 20000 },
    { id: 'ml2', amount: '172 Diamonds', price: 40000 },
    { id: 'ml3', amount: '257 Diamonds', price: 60000 },
    { id: 'ml4', amount: '706 Diamonds', price: 150000 },
    { id: 'ml5', amount: '1412 Diamonds', price: 300000 },
    { id: 'ml6', amount: '2194 Diamonds', price: 450000 }
  ],
  pubgm: [
    { id: 'pb1', amount: '60 UC', price: 15000 },
    { id: 'pb2', amount: '325 UC', price: 75000 },
    { id: 'pb3', amount: '660 UC', price: 145000 },
    { id: 'pb4', amount: '1800 UC', price: 380000 },
    { id: 'pb5', amount: '3850 UC', price: 750000 }
  ],
  ff: [
    { id: 'ff1', amount: '70 Diamonds', price: 10000 },
    { id: 'ff2', amount: '140 Diamonds', price: 20000 },
    { id: 'ff3', amount: '355 Diamonds', price: 50000 },
    { id: 'ff4', amount: '720 Diamonds', price: 100000 },
    { id: 'ff5', amount: '1440 Diamonds', price: 200000 }
  ]
};
