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

  export interface PaymentSuccess {
    transactionId: string;
    amount: number;
    timestamp: string;
  }

  export interface PaymentData extends PaymentFormData {
    amount: number;
  }

  export interface PaymentFormData {
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    cardholderName: string;
  }
}
