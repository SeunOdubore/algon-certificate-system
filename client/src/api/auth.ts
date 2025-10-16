// src/api/auth.ts
import API from './client';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    email: string;
    role: 'MASTER_ADMIN' | 'LG_ADMIN' | 'APPLICANT';
  };
}

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await API.post('/auth/login', credentials);
  return response.data;
};