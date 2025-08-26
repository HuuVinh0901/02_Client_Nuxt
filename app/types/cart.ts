export interface Product {
  id: number;
  uuid: string;
  category_id: number;
  product_name: string;
  image: string | null;
  price: string;
  quantity: number;
  description: string;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: number;
  cart_id: number;
  product_id: number;
  quantity: number;
  price: string;
  created_at: string;
  updated_at: string;
  product: Product | null;
}

export interface Cart {
  id: number;
  user_id: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  items: CartItem[];
}

export interface CartResponse {
  status: number;
  message: string;
  result: Cart;
}

export interface AddCartItemPayload {
  product_uuid: string;
  quantity: number;
}
