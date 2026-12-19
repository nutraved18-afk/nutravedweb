import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  OnDestroy,
  Output,
  inject,
} from '@angular/core';
import gsap from 'gsap';
import { Whatsapp } from '../../services/whatsapp';
import { PRODUCTS } from '../../data/products';
import { Product } from '../../models/product.model';
import { HeroStage3d } from '../hero-stage-3d/hero-stage-3d';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [HeroStage3d],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements AfterViewInit, OnDestroy {
  @Output() inspectProduct = new EventEmitter<Product>();

  /** Only products whose real pack shot is complete and legible are featured in the hero. */
  featuredProducts: Product[] = [
    'cow-ghee',
    'jaggery-cubes',
    'kairy-lonche',
    'kala-masala',
    'avla-muramba',
  ]
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  private whatsapp = inject(Whatsapp);
  private host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private zone = inject(NgZone);
  private mm?: gsap.MatchMedia;

  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      this.mm = gsap.matchMedia();
      this.mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = (s: string) => this.host.querySelectorAll(s);
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from(q('.hero__badges > *'), { autoAlpha: 0, y: 14, stagger: 0.08, duration: 0.7 })
          .from(q('.hero__line > span'), { yPercent: 115, duration: 1.1, stagger: 0.14 }, '-=0.45')
          .from(
            q('.hero__subtext, .hero__ctas > *'),
            { autoAlpha: 0, y: 22, stagger: 0.08, duration: 0.8 },
            '-=0.7',
          )
          .from(q('.hero__stat'), { autoAlpha: 0, y: 16, stagger: 0.07, duration: 0.7 }, '-=0.5')
          .from(
            q('.hero__visual'),
            { autoAlpha: 0, scale: 0.96, duration: 1.3, ease: 'power2.out' },
            0.2,
          );
      });
    });
  }

  ngOnDestroy(): void {
    this.mm?.revert();
  }

  openEnquiry(): void {
    this.whatsapp.openGeneralEnquiry();
  }

  onInspectProduct(product: Product): void {
    this.inspectProduct.emit(product);
  }
}
