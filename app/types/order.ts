export interface Order {
  id: number;
  uuid: string;
  user_id: number;
  total: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface OrderResponse {
  data: Order[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}
