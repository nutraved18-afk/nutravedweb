import { Component } from '@angular/core';
import { Whatsapp } from '../../services/whatsapp';

@Component({
  selector: 'app-whatsapp-float',
  standalone: true,
  templateUrl: './whatsapp-float.html',
  styleUrl: './whatsapp-float.scss'
})
export class WhatsappFloat {
  constructor(private whatsapp: Whatsapp) {}

  open(): void {
    this.whatsapp.openGeneralEnquiry();
  }
}