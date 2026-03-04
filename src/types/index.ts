export type Category = 'gaming' | 'streaming' | 'tech';

export interface Product {
  slug: string;
  name: string;
  category: Category;
  region?: string;
  value?: string;
  priceTND?: number;
  originalPriceTND?: number;
  shortDescription: string;
  image?: string;
  badge?: string;
  redeemSteps: string[];
  faq: { question: string; answer: string }[];
}

export type OrderStatus = 'PENDING_PAYMENT' | 'PAID' | 'DELIVERED' | 'CANCELLED';

export type PaymentMethod = 'd17' | 'edinar' | 'bank_transfer';

export interface Order {
  id: string;
  userId?: string;
  productSlug: string;
  productName: string;
  priceTND: number;
  customerName: string;
  customerEmail: string;
  customerWhatsApp: string;
  paymentMethod?: PaymentMethod;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}
