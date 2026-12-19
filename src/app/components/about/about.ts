import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { Parallax, Reveal } from '../../directives/motion';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [Reveal, Parallax],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  fssai = SITE_CONFIG.fssaiLicense;
}
