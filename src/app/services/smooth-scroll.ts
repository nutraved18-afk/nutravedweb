import { Injectable, NgZone, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Lenis smooth scrolling driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Disabled (native scrolling) when the user prefers reduced motion; touch devices keep native scroll.
 */
@Injectable({ providedIn: 'root' })
export class SmoothScroll {
  private zone = inject(NgZone);
  private browser = isPlatformBrowser(inject(PLATFORM_ID));
  private lenis?: Lenis;
  private locks = new Set<string>();

  init(): void {
    if (!this.browser) return;
    gsap.registerPlugin(ScrollTrigger);

    this.zone.runOutsideAngular(() => {
      document.addEventListener('click', this.onAnchorClick);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      this.lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95, autoRaf: false });
      this.lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => this.lenis?.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    });
  }

  /** Freeze page scroll (menu / modal open). Keyed so several owners can lock independently. */
  setLocked(key: string, locked: boolean): void {
    if (!this.browser) return;
    locked ? this.locks.add(key) : this.locks.delete(key);
    const frozen = this.locks.size > 0;
    if (this.lenis) frozen ? this.lenis.stop() : this.lenis.start();
    document.documentElement.style.overflow = frozen && !this.lenis ? 'hidden' : '';
  }

  scrollTo(target: HTMLElement | string): void {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    if (this.lenis)
      this.lenis.scrollTo(el, {
        offset: -(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0),
        duration: 1.3,
      });
    else el.scrollIntoView();
  }

  private onAnchorClick = (event: MouseEvent): void => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
    const link = (event.target as Element | null)?.closest?.(
      'a[href^="#"]',
    ) as HTMLAnchorElement | null;
    const hash = link?.getAttribute('href');
    if (!link || !hash || hash.length < 2) return;
    const el = document.querySelector<HTMLElement>(hash);
    if (!el) return;
    event.preventDefault();
    this.scrollTo(el);
    history.replaceState(null, '', hash);
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  };
}
