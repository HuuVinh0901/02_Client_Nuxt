// src/types/auth.ts
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResult {
  token: string;
  name: string;
  email: string;
  role: string;
  expires_at: number;
}

export interface AuthUser {
  uuid: string;
  user_name: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
}