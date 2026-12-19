import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  brandName = SITE_CONFIG.brandName;
  tagline = SITE_CONFIG.tagline;
  instagramUrl = SITE_CONFIG.instagramUrl;
  location = SITE_CONFIG.location;
  fssaiLicense = SITE_CONFIG.fssaiLicense;
  year = new Date().getFullYear();
}
