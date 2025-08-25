// types/product.ts
export interface ProductAttribute {
  id: string;
  name: string;
  value: string;
}

export interface Product {
  id: number;
  uuid: string;
  product_name: string;
  category_id: string | null;
  quantity: number;
  price: number;
  description: string;
  image?: string | null;
  attributes?: ProductAttribute[]; 
  created_at?: string;
  updated_at?: string;
}

export interface ProductResponse {
  result: {
    data: Product[];
    total: number;
    per_page: number;
    current_page: number;
  };
}
