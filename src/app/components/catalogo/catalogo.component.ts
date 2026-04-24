import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.scss',
})
export class CatalogoComponent implements OnInit {
  productos: Product[] = [];
  cargando = false;
  error = false;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.cargando = true;
    this.error = false;
    this.productService.getProducts().subscribe({
      next: (data) => {
        console.log('Productos cargados:', data);
        this.productos = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error cargando productos:', err);
        this.error = true;
        this.cargando = false;
      },
    });
  }

  onImageError(producto: Product) {
    producto.imagen = '/images/logo.png';
  }
}
