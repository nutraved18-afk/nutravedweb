import { Component, EventEmitter, Output, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PRODUCTS } from '../../data/products';
import { Product } from '../../models/product.model';
import { Reveal } from '../../directives/motion';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule, ProductCard, Reveal],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  @Output() selectProduct = new EventEmitter<Product>();

  allProducts: Product[] = PRODUCTS;
  selectedCategory = signal<string>('All');
  searchQuery = signal<string>('');

  categories = computed(() => {
    const counts = new Map<string, number>();
    for (const p of this.allProducts) {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    }
    return [
      { label: 'All', count: this.allProducts.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  });

  filteredProducts = computed(() => {
    const cat = this.selectedCategory();
    const q = this.searchQuery().trim().toLowerCase();
    return this.allProducts.filter((p) => {
      const matchesCat = cat === 'All' || p.category === cat;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.englishName.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  });

  setCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  onSearchChange(value: string): void {
    this.searchQuery.set(value);
  }

  onQuickView(product: Product): void {
    this.selectProduct.emit(product);
  }
}
