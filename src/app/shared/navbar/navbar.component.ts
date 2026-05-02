import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit {
  cartCount = 0;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.cart$.subscribe((items) => {
      this.cartCount = items.reduce((sum, item) => sum + item.cantidad, 0);
    });
  }
}
