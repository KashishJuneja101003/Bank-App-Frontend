import { Role } from "../enums/Role";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  role: Role;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: 'CLERK' | 'MANAGER';
}

export interface AuthResponse {
  token: string;
  role: 'CLERK' | 'MANAGER';
  name?: string;
}