export type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  details: string[];
  material: string;
  sizes?: string[];
  colors: string[];
};

export type CartItem = Product & {
  qty: number;
  selectedColor: string;
  selectedSize?: string;
};

export type PayMethod = "card" | "upi" | "cod";
export type CheckoutStep = "details" | "payment" | "confirmed";
