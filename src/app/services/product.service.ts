import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Product, CartItem } from '../models/product.model';
import productsData from '../../../public/data/products.json';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = productsData as Product[];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();

  getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number): Observable<Product | undefined> {
    return new Observable((observer) => {
      this.getProducts().subscribe((products) => {
        observer.next(products.find((p) => p.id === id));
        observer.complete();
      });
    });
  }

  getFeaturedProducts(): Observable<Product[]> {
    return new Observable((observer) => {
      this.getProducts().subscribe((products) => {
        observer.next(products.filter((p) => p.destacado));
        observer.complete();
      });
    });
  }

  addToCart(producto: Product, cantidad: number = 1): void {
    const currentCart = this.cartSubject.value;
    const existingItem = currentCart.find((item) => item.producto.id === producto.id);

    if (existingItem) {
      existingItem.cantidad += cantidad;
    } else {
      currentCart.push({ producto, cantidad });
    }

    this.cartSubject.next([...currentCart]);
  }

  getCart(): CartItem[] {
    return this.cartSubject.value;
  }

  getCartTotal(): number {
    return this.cartSubject.value.reduce(
      (total, item) => total + item.producto.precio * item.cantidad,
      0,
    );
  }

  clearCart(): void {
    this.cartSubject.next([]);
  }

  removeFromCart(productId: number): void {
    const updatedCart = this.cartSubject.value.filter((item) => item.producto.id !== productId);
    this.cartSubject.next(updatedCart);
  }
}
