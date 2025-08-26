export interface Role {
  id: number | string;
  name: string;
}

export interface User {
  uuid: string;
  name: string;
  user_name: string;
  email: string;
  role: Role | number | string;
  created_at?: string;
  updated_at?: string;
}

export interface UserResponse {
  data: User[];
  total: number;
  per_page: number;
  current_page: number;
}
