import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  brandName = SITE_CONFIG.brandName;
  tagline = SITE_CONFIG.tagline;
  instagramUrl = SITE_CONFIG.instagramUrl;
  year = new Date().getFullYear();
}