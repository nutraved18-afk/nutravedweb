import { Component } from '@angular/core';
import { Whatsapp } from '../../services/whatsapp';
import { Reveal } from '../../directives/motion';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [Reveal],
  templateUrl: './cta.html',
  styleUrl: './cta.scss',
})
export class Cta {
  constructor(private whatsapp: Whatsapp) {}

  contact(): void {
    this.whatsapp.openGeneralEnquiry();
  }
}
