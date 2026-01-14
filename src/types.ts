export interface Product {
    id?: number;
    name: string;
    description: string;
    price: number;
  }
  
  export interface AuthRequest {
    username: string;
    password: string;
  }
  
  export interface AuthResponse {
    token: string;
  }
  
  export interface User {
    username: string;
    token: string;
  }