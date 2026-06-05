import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CartFacade } from '../../services/cart.facade';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart-sidebar',
  templateUrl: './cart-sidebar.component.html',
  styleUrls: ['./cart-sidebar.component.scss'],
})
export class CartSidebarComponent {
  @Output() closed = new EventEmitter<void>();

  private readonly cart = inject(CartFacade);
  readonly items$ = this.cart.items$;
  readonly total$ = this.cart.total$;

  increment(productId: number): void { this.cart.increment(productId); }
  decrement(productId: number): void { this.cart.decrement(productId); }
  remove(productId: number): void { this.cart.remove(productId); }

  trackById(_index: number, item: CartItem): number {
    return item.product.id;
  }
}
