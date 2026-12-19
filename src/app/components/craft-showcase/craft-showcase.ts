import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '../../directives/motion';

interface CraftPillar {
  id: string;
  tag: string;
  title: string;
  marathiTitle: string;
  description: string;
  accent: string;
  badge: string;
  /** real NutraVed pack photo that represents this pillar */
  image: string;
  imageAlt: string;
}

/**
 * Four-pillar scroll story. On desktop the product photo column stays pinned (CSS sticky) while the steps scroll and
 * GSAP ScrollTrigger switches the active pillar; on phones/tablets every step carries its own photo (no pinning,
 * no WebGL).
 */
@Component({
  selector: 'app-craft-showcase',
  standalone: true,
  imports: [Reveal],
  templateUrl: './craft-showcase.html',
  styleUrl: './craft-showcase.scss',
})
export class CraftShowcase implements AfterViewInit, OnDestroy {
  @ViewChild('sectionRoot', { static: true }) sectionRoot!: ElementRef<HTMLElement>;

  activeStep = signal(0);

  steps: CraftPillar[] = [
    {
      id: 'ghee',
      tag: '01 • Bilona Method',
      title: 'Slow-Churned Pure Cow Ghee',
      marathiTitle: 'पारंपरिक बिलोना पद्धत',
      description:
        'Prepared from pure desi cow milk without shortcuts, preserving rich golden aroma and fat-soluble nutrients.',
      accent: '#D49A36',
      badge: 'FSSAI 215260880001120',
      image: 'products/cow-ghee-pack.webp',
      imageAlt: 'NutraVed Pure Cow Ghee jar',
    },
    {
      id: 'jaggery',
      tag: '02 • Chemical-Free',
      title: 'Unrefined Organic Jaggery',
      marathiTitle: 'रसायनमुक्त सेंद्रिय गुळ',
      description:
        'Cubes, traditional bricks, and fine powder crafted purely from sugarcane juice—zero bleaching or chemicals.',
      accent: '#B87333',
      badge: '100% Unrefined Sweetness',
      image: 'products/jaggery-cubes.webp',
      imageAlt: 'NutraVed Organic Jaggery Cubes pack',
    },
    {
      id: 'pickles',
      tag: '03 • Zero Preservatives',
      title: 'Homestyle Pickles & Muramba',
      marathiTitle: 'घरगुती लोणचे व मुरंबा',
      description:
        'Limbu Crush sweetened with organic jaggery, Kairy Lonche, Avla Muramba & Limbu Mirchi—no refined sugar or artificial colours.',
      accent: '#C99A2E',
      badge: 'No Sugar • No Colours',
      image: 'products/kairy-lonche.webp',
      imageAlt: 'NutraVed Kairy Lonche raw mango pickle jar',
    },
    {
      id: 'masale',
      tag: '04 • Small-Batch Roast',
      title: 'Khandeshi & Maharashtrian Masale',
      marathiTitle: 'अस्सल घरगुती मसाले',
      description:
        '11 freshly milled spice blends from Kala & Kanda-Lasun Masala to aromatic Tea & Biryani Masala.',
      accent: '#B85D48',
      badge: '11 Signature Blends',
      image: 'products/kala-masala.webp',
      imageAlt: 'NutraVed Kala Masala pouch',
    },
  ];

  private zone = inject(NgZone);
  private mm?: gsap.MatchMedia;

  ngAfterViewInit(): void {
    gsap.registerPlugin(ScrollTrigger);
    this.zone.runOutsideAngular(() => {
      this.mm = gsap.matchMedia();
      this.mm.add('(min-width: 960px)', () => {
        this.sectionRoot.nativeElement.querySelectorAll('.craft__step').forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 58%',
            end: 'bottom 58%',
            onToggle: (self) => self.isActive && this.zone.run(() => this.activeStep.set(i)),
          });
        });
      });
    });
  }

  ngOnDestroy(): void {
    this.mm?.revert();
  }
}
