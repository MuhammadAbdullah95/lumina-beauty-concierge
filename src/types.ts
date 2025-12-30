
export enum Category {
  SKINCARE = 'Skin Care',
  HAIRCARE = 'Hair Care'
}

export interface Product {
  no: number;
  name: string;
  price: number;
  category: Category;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Message {
  role: 'assistant' | 'user';
  content: string;
  timestamp: Date;
}

export enum OrderStep {
  INITIAL = 'INITIAL',
  AWAITING_SELECTION = 'AWAITING_SELECTION',
  BILLING = 'BILLING',
  CONFIRMED = 'CONFIRMED'
}
