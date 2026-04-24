export interface User {
  id?: number;
  nombre: string;
  email: string;
  password: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface ContactMessage {
  nombre: string;
  email: string;
  mensaje: string;
}
