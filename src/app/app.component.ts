import { Component, ViewChild, inject } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { CartFacade } from './services/cart.facade';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  @ViewChild('cartNav') cartNav!: MatSidenav;

  private readonly cart = inject(CartFacade);
  readonly cartCount$ = this.cart.count$;

  toggleCart(): void {
    this.cartNav.toggle();
  }
}
