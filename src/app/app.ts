import { Component } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { BrandPillars } from './components/brand-pillars/brand-pillars';
import { About } from './components/about/about';
import { Products } from './components/products/products';
import { Cta } from './components/cta/cta';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { InstagramFloat } from './components/instagram-float/instagram-float';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Hero, BrandPillars, About, Products, Cta, Contact, Footer, InstagramFloat],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}