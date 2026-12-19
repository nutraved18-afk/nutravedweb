import { Component, EventEmitter, Input, OnChanges, Output, signal } from '@angular/core';
import { Product, ProductVariant } from '../../models/product.model';
import { Whatsapp } from '../../services/whatsapp';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard implements OnChanges {
  @Input({ required: true }) product!: Product;
  @Output() quickView = new EventEmitter<Product>();

  imageFailed = false;
  selectedVariant = signal<ProductVariant | undefined>(undefined);
  tilt = signal('');

  constructor(private whatsapp: Whatsapp) {}

  get isIngredient(): boolean {
    return this.product?.imageKind === 'ingredient';
  }

  ngOnChanges(): void {
    this.imageFailed = false;
    this.selectedVariant.set(this.product?.priceList?.[0]);
  }

  onImageError(): void {
    this.imageFailed = true;
  }

  selectVariant(variant: ProductVariant, event: Event): void {
    event.stopPropagation();
    this.selectedVariant.set(variant);
  }

  openQuickView(event?: Event): void {
    event?.stopPropagation();
    this.quickView.emit(this.product);
  }

  order(event: Event): void {
    event.stopPropagation();
    this.whatsapp.openProductEnquiry(this.product, this.selectedVariant(), 1);
  }

  /** Subtle depth tilt on mouse hover only (touch and reduced-motion users get none). */
  onPointerMove(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const y = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    this.tilt.set(
      `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`,
    );
  }

  onPointerLeave(): void {
    this.tilt.set('');
  }
}
