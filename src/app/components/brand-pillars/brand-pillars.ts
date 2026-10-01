import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Pillar {
  icon: string;
  text: string;
}

@Component({
  selector: 'app-brand-pillars',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brand-pillars.html',
  styleUrl: './brand-pillars.scss'
})
export class BrandPillars {
  pillars: Pillar[] = [
    { icon: 'fa-solid fa-leaf', text: 'शुद्ध आणि नैसर्गिक' },
    { icon: 'fa-solid fa-heart-pulse', text: 'आरोग्यदायी आणि पौष्टिक' },
    { icon: 'fa-solid fa-mortar-pestle', text: 'पारंपरिक पद्धतीने' },
    { icon: 'fa-solid fa-people-roof', text: 'संपूर्ण कुटुंबासाठी' },
    { icon: 'fa-solid fa-ban', text: 'कोणतेही कृत्रिम रंग नाही' }
  ];
}