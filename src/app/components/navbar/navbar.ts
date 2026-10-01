import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SITE_CONFIG } from '../../config/site.config';
import { Whatsapp } from '../../services/whatsapp';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  brandName = SITE_CONFIG.brandName;
  isMenuOpen = false;

  constructor(private whatsapp: Whatsapp) {}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  orderOnWhatsapp(): void {
    this.whatsapp.openGeneralEnquiry();
    this.closeMenu();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }
}