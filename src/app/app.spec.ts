import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app';
import { PRODUCTS } from './data/products';

describe('App', () => {
  beforeEach(async () => {
    // jsdom has no matchMedia; GSAP/Lenis and the reduced-motion checks need it
    window.matchMedia ??= ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
    const noop = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    (globalThis as any).ResizeObserver ??= noop;
    (globalThis as any).IntersectionObserver ??= noop;
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should load all 19 Instagram products from products.json', () => {
    expect(PRODUCTS.length).toBe(19);
    expect(PRODUCTS.some((p) => p.id === 'kairy-lonche')).toBe(true);
    expect(PRODUCTS.some((p) => p.id === 'cow-ghee')).toBe(true);
  });

  it('should render the hero heading and product cards', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('शुद्धता जी');
    expect(compiled.querySelectorAll('app-product-card').length).toBe(19);
  });
});
