import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { Whatsapp } from '../../services/whatsapp';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {
  @Input({ required: true }) product!: Product;
  imageFailed = false;

  constructor(private whatsapp: Whatsapp) {}

  onImageError(): void {
    this.imageFailed = true;
  }

  order(): void {
    this.whatsapp.openProductEnquiry(this.product);
  }
}