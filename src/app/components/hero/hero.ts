import { Component } from '@angular/core';
import { Whatsapp } from '../../services/whatsapp';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {
  constructor(private whatsapp: Whatsapp) {}

  openEnquiry(): void {
    this.whatsapp.openGeneralEnquiry();
  }
}