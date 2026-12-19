import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  ViewChild,
  signal,
} from '@angular/core';
import { Product, ProductVariant } from '../../models/product.model';
import { Whatsapp } from '../../services/whatsapp';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [],
  templateUrl: './product-modal.html',
  styleUrl: './product-modal.scss',
})
export class ProductModal implements OnChanges {
  @Input() product: Product | null = null;
  @Output() closed = new EventEmitter<void>();

  selectedVariant = signal<ProductVariant | undefined>(undefined);
  quantity = signal(1);
  tiltTransform = signal('perspective(900px) rotateX(0deg) rotateY(0deg)');

  constructor(private whatsapp: Whatsapp) {}

  @ViewChild('panel') panel?: ElementRef<HTMLElement>;
  @ViewChild('closeBtn') closeBtn?: ElementRef<HTMLButtonElement>;
  private opener: HTMLElement | null = null;

  ngOnChanges(): void {
    if (this.product) {
      this.selectedVariant.set(this.product.priceList?.[0]);
      this.quantity.set(1);
      this.tiltTransform.set('perspective(900px) rotateX(0deg) rotateY(0deg)');
      // remember who opened the dialog so focus can return there, then move focus inside it
      this.opener ??= document.activeElement as HTMLElement | null;
      setTimeout(() => this.closeBtn?.nativeElement.focus());
    } else if (this.opener) {
      this.opener.focus?.();
      this.opener = null;
    }
  }

  /** Keep Tab / Shift+Tab inside the open dialog. */
  onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || !this.panel) return;
    const items = Array.from(
      this.panel.nativeElement.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea',
      ),
    ).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === this.panel.nativeElement)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.product) {
      this.close();
    }
  }

  close(): void {
    this.closed.emit();
  }

  selectVariant(variant: ProductVariant): void {
    this.selectedVariant.set(variant);
  }

  decrementQty(): void {
    this.quantity.update((q) => Math.max(1, q - 1));
  }

  incrementQty(): void {
    this.quantity.update((q) => Math.min(20, q + 1));
  }

  onStageMove(event: PointerEvent): void {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const y = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    const rx = (-y * 16).toFixed(2);
    const ry = (x * 18).toFixed(2);
    this.tiltTransform.set(
      `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.03, 1.03, 1.03)`,
    );
  }

  onStageLeave(): void {
    this.tiltTransform.set('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  }

  orderOnWhatsapp(): void {
    if (!this.product) return;
    this.whatsapp.openProductEnquiry(this.product, this.selectedVariant(), this.quantity());
  }
}
