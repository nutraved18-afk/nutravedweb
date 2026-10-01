import { Component } from '@angular/core';
import { Whatsapp } from '../../services/whatsapp';

@Component({
  selector: 'app-cta',
  standalone: true,
  templateUrl: './cta.html',
  styleUrl: './cta.scss'
})
export class Cta {
  constructor(private whatsapp: Whatsapp) {}

  contact(): void {
    this.whatsapp.openGeneralEnquiry();
  }
}