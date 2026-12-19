import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  inject,
} from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const NO_PREF = '(prefers-reduced-motion: no-preference)';

/**
 * Scroll-triggered entrance. Variants: up (default) · fade · stagger (animates direct children) ·
 * mask (clip-path image reveal with a slight zoom-out). Does nothing under prefers-reduced-motion.
 */
@Directive({ selector: '[appReveal]', standalone: true })
export class Reveal implements AfterViewInit, OnDestroy {
  @Input('appReveal') variant: '' | 'up' | 'fade' | 'stagger' | 'mask' = 'up';
  @Input() revealDelay = 0;

  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private zone = inject(NgZone);
  private mm?: gsap.MatchMedia;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);
    const variant = this.variant || 'up';
    const trigger = { trigger: this.el, start: 'top 88%', once: true };

    this.zone.runOutsideAngular(() => {
      this.mm = gsap.matchMedia();
      this.mm.add(NO_PREF, () => {
        // clearProps so a finished entrance never leaves an inline transform that would beat CSS :hover rules
        const base = {
          duration: 0.95,
          ease: 'power3.out',
          delay: this.revealDelay,
          scrollTrigger: trigger,
          clearProps: 'transform',
        };
        if (variant === 'fade') gsap.from(this.el, { autoAlpha: 0, ...base });
        else if (variant === 'stagger')
          gsap.from(this.el.children, { autoAlpha: 0, y: 28, stagger: 0.09, ...base });
        else if (variant === 'mask') {
          gsap.from(this.el, {
            clipPath: 'inset(0 0 100% 0 round 24px)',
            ...base,
            duration: 1.2,
            ease: 'power4.inOut',
          });
          const img = this.el.querySelector('img');
          if (img) gsap.from(img, { scale: 1.18, ...base, duration: 1.6 });
        } else gsap.from(this.el, { autoAlpha: 0, y: 34, ...base });
      });
    });
  }

  ngOnDestroy(): void {
    this.mm?.revert();
  }
}

/** Gentle vertical parallax (percent of own height). Desktop/tablet only, never under reduced motion. */
@Directive({ selector: '[appParallax]', standalone: true })
export class Parallax implements AfterViewInit, OnDestroy {
  @Input('appParallax') speed: number | string = 8;

  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private zone = inject(NgZone);
  private mm?: gsap.MatchMedia;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);
    const speed = Number(this.speed) || 8;
    this.zone.runOutsideAngular(() => {
      this.mm = gsap.matchMedia();
      this.mm.add(`(min-width: 768px) and ${NO_PREF}`, () => {
        gsap.fromTo(
          this.el,
          { yPercent: -speed },
          {
            yPercent: speed,
            ease: 'none',
            scrollTrigger: { trigger: this.el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          },
        );
      });
    });
  }

  ngOnDestroy(): void {
    this.mm?.revert();
  }
}
