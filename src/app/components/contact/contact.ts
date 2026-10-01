import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { SITE_CONFIG } from '../../config/site.config';
import { PRODUCTS } from '../../data/products';

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  products = PRODUCTS;
  state: SubmitState = 'idle';
  formspreeEndpoint = SITE_CONFIG.formspreeEndpoint;
  form: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      email: ['', [Validators.required, Validators.email]],
      product: [''],
      message: ['', Validators.required]
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (!this.formspreeEndpoint) {
      this.state = 'error';
      return;
    }

    this.state = 'loading';

    this.http.post(this.formspreeEndpoint, this.form.value, {
      headers: { Accept: 'application/json' }
    }).subscribe({
      next: () => {
        this.state = 'success';
        this.form.reset();
      },
      error: () => {
        this.state = 'error';
      }
    });
  }
}