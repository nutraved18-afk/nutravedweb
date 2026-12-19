import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Reveal } from '../../directives/motion';
import { HttpClient } from '@angular/common/http';
import { SITE_CONFIG } from '../../config/site.config';
import { PRODUCTS } from '../../data/products';

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  site = SITE_CONFIG;
  products = PRODUCTS;
  state: SubmitState = 'idle';
  formspreeEndpoint = SITE_CONFIG.formspreeEndpoint;
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      email: ['', [Validators.required, Validators.email]],
      product: [''],
      message: ['', Validators.required],
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (!this.formspreeEndpoint) {
      const { name, mobile, email, product, message } = this.form.value;
      const text =
        `Hello NutraVed team!\n\n` +
        `Name: ${name}\nMobile: ${mobile}\nEmail: ${email}` +
        (product ? `\nProduct: ${product}` : '') +
        `\nMessage: ${message}`;
      const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener');
      this.state = 'success';
      this.form.reset();
      return;
    }

    this.state = 'loading';

    this.http
      .post(this.formspreeEndpoint, this.form.value, {
        headers: { Accept: 'application/json' },
      })
      .subscribe({
        next: () => {
          this.state = 'success';
          this.form.reset();
        },
        error: () => {
          this.state = 'error';
        },
      });
  }
}
