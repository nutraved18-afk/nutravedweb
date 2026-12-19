import { Component, HostListener, inject, signal } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { Whatsapp } from '../../services/whatsapp';
import { SmoothScroll } from '../../services/smooth-scroll';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  brandName = SITE_CONFIG.brandName;
  isMenuOpen = signal(false);
  scrolled = signal(false);

  links = [
    { href: '#home', label: 'Home' },
    { href: '#craft', label: 'Craft' },
    { href: '#about', label: 'About Us' },
    { href: '#products', label: 'Our Products' },
    { href: '#contact', label: 'Contact' },
  ];

  private whatsapp = inject(Whatsapp);
  private smoothScroll = inject(SmoothScroll);

  toggleMenu(): void {
    this.setMenu(!this.isMenuOpen());
  }

  closeMenu(): void {
    this.setMenu(false);
  }

  orderOnWhatsapp(): void {
    this.whatsapp.openGeneralEnquiry();
    this.closeMenu();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const past = window.scrollY > 24;
    if (past !== this.scrolled()) this.scrolled.set(past);
  }

  /** Leaving the mobile layout while the drawer is open must release the scroll lock. */
  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 900) this.closeMenu();
  }

  private setMenu(open: boolean): void {
    this.isMenuOpen.set(open);
    this.smoothScroll.setLocked('menu', open);
  }
}
