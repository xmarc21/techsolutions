import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartItem } from '../../models/product.model';

@Component({
  selector: 'app-pago',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './pago.component.html',
  styleUrl: './pago.component.scss',
})
export class PagoComponent implements OnInit {
  cartItems: CartItem[] = [];
  total = 0;
  pagoForm;
  submitted = false;
  pagoExitoso = false;
  metodoPago: 'tarjeta' | 'paypal' | 'transferencia' = 'tarjeta';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
  ) {
    this.pagoForm = this.fb.group({
      // Payment fields
      titular: ['', [Validators.required, Validators.minLength(3)]],
      numeroTarjeta: ['', [Validators.required, Validators.pattern(/^[0-9]{16}$/)]],
      fechaExp: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
      cvv: ['', [Validators.required, Validators.pattern(/^[0-9]{3}$/)]],
      // Shipping fields
      nombreEnvio: ['', Validators.required],
      apellidos: ['', Validators.required],
      telefono: ['', [Validators.required, Validators.pattern(/^\+?[0-9]{9,12}$/)]],
      direccion: ['', Validators.required],
      ciudad: ['', Validators.required],
      codigoPostal: ['', [Validators.required, Validators.pattern(/^[0-9]{5}$/)]],
      notas: [''],
    });
  }

  ngOnInit() {
    this.productService.cart$.subscribe((items) => {
      this.cartItems = items;
      this.total = this.productService.getCartTotal();
    });
  }

  seleccionarMetodoPago(metodo: 'tarjeta' | 'paypal' | 'transferencia') {
    this.metodoPago = metodo;
  }

  onSubmit() {
    this.submitted = true;
    if (this.pagoForm.valid && this.cartItems.length > 0) {
      this.pagoExitoso = true;
      this.productService.clearCart();
      this.pagoForm.reset();
      this.submitted = false;
    } else {
      this.pagoForm.markAllAsTouched();
    }
  }

  removeItem(productId: number) {
    this.productService.removeFromCart(productId);
  }
}
