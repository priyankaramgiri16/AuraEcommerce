import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, CurrencyPipe],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  submitted = false;
  orderPlaced = false;

  checkoutForm = this.fb.group({
    customerName: ['', [Validators.required, Validators.minLength(3)]],
    address: ['', [Validators.required]],
    mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
  });

  constructor(
    private fb: FormBuilder,
    public cartService: CartService
  ) {}

  get f() {
    return this.checkoutForm.controls;
  }

  placeOrder(): void {
    this.submitted = true;

    if (this.checkoutForm.invalid || this.cartService.getItems().length === 0) {
      return;
    }

    this.orderPlaced = true;
    this.cartService.clearCart();
    this.checkoutForm.reset();
    this.submitted = false;
  }
}
