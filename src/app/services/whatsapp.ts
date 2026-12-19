import { Injectable } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';
import { Product, ProductVariant } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class Whatsapp {
  openGeneralEnquiry(): void {
    const message = `Hello NutraVed team! I'd like to know more about your pure and traditional products.`;
    this.openWhatsApp(message);
  }

  openProductEnquiry(
    product: Product,
    selectedVariant?: ProductVariant,
    quantity = 1
  ): void {
    const variantLine = selectedVariant
      ? `\nPack Size: ${selectedVariant.size} (₹${selectedVariant.price})\nQuantity: ${quantity}`
      : `\nPlease share pricing details and available pack sizes.`;

    const message =
      `Hello NutraVed team!\n\n` +
      `I'm interested in:\n${product.englishName} (${product.name}).` +
      `${variantLine}\n\n` +
      `Thank you!`;
    this.openWhatsApp(message);
  }

  private openWhatsApp(message: string): void {
    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
    window.open(url, '_blank', 'noopener');
  }
}
