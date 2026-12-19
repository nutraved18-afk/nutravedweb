import { Component, effect, inject, signal } from '@angular/core';
import { SmoothScroll } from './services/smooth-scroll';

import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { BrandPillars } from './components/brand-pillars/brand-pillars';
import { CraftShowcase } from './components/craft-showcase/craft-showcase';
import { About } from './components/about/about';
import { Products } from './components/products/products';
import { Cta } from './components/cta/cta';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { InstagramFloat } from './components/instagram-float/instagram-float';
import { ProductModal } from './components/product-modal/product-modal';
import { Product } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Navbar,
    Hero,
    BrandPillars,
    CraftShowcase,
    About,
    Products,
    Cta,
    Contact,
    Footer,
    InstagramFloat,
    ProductModal,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  activeModalProduct = signal<Product | null>(null);
  private smoothScroll = inject(SmoothScroll);

  constructor() {
    this.smoothScroll.init();
    effect(() => this.smoothScroll.setLocked('modal', this.activeModalProduct() !== null));
  }

  openProductModal(product: Product): void {
    this.activeModalProduct.set(product);
  }

  closeProductModal(): void {
    this.activeModalProduct.set(null);
  }
}
