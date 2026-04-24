export interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  categoria: string;
  destacado?: boolean;
}

export interface CartItem {
  producto: Product;
  cantidad: number;
}
