import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './producto-detalle.component.html',
  styleUrl: './producto-detalle.component.scss',
})
export class ProductoDetalleComponent implements OnInit {
  producto: Product | undefined;
  cantidad = 1;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(id).subscribe((p) => {
      this.producto = p;
    });
  }

  addToCart() {
    if (this.producto) {
      this.productService.addToCart(this.producto, this.cantidad);
      alert(`${this.producto.nombre} añadido al carrito`);
    }
  }

  onImageError() {
    if (this.producto) {
      this.producto.imagen = 'images/logo.png';
    }
  }
}
