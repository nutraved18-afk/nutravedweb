import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { WhatsappFloat } from '../whatsapp-float/whatsapp-float';

@Component({
  selector: 'app-instagram-float',
  standalone: true,
  imports: [WhatsappFloat],
  templateUrl: './instagram-float.html',
  styleUrl: './instagram-float.scss'
})
export class InstagramFloat {
  instagramUrl = SITE_CONFIG.instagramUrl;
}