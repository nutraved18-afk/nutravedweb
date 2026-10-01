import { Component } from '@angular/core';
import { WhatsappFloat } from '../whatsapp-float/whatsapp-float';

@Component({
  selector: 'app-instagram-float',
  standalone: true,
  imports: [WhatsappFloat],
  templateUrl: './instagram-float.html',
  styleUrl: './instagram-float.scss'
})
export class InstagramFloat {}