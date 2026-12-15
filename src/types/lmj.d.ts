declare module "lmj" {
  export interface Plant {
    name: string;
    category: string;
    id: string;
    light: number;
    water: number;
    cover: string;
    price: number;
    description: string;
  }

  export interface CartItem extends Plant {
    amount: number;
  }

  export interface PaymentResult {
    transactionId: string;
    amount: number;
    timestamp: string;
  }
}
