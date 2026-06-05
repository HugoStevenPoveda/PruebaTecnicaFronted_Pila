import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartFacade {
  private readonly _items$ = new BehaviorSubject<CartItem[]>([]);

  readonly items$ = this._items$.asObservable();

  readonly count$ = this.items$.pipe(
    map(items => items.reduce((sum, i) => sum + i.quantity, 0)),
  );

  readonly total$ = this.items$.pipe(
    map(items => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)),
  );

  add(product: Product): void {
    const current = this._items$.getValue();
    const exists = current.find(i => i.product.id === product.id);
    if (exists) {
      this._items$.next(
        current.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i),
      );
    } else {
      this._items$.next([...current, { product, quantity: 1 }]);
    }
  }

  increment(productId: number): void {
    this._items$.next(
      this._items$.getValue().map(i =>
        i.product.id === productId ? { ...i, quantity: i.quantity + 1 } : i,
      ),
    );
  }

  decrement(productId: number): void {
    const item = this._items$.getValue().find(i => i.product.id === productId);
    if (!item) return;
    if (item.quantity === 1) {
      this.remove(productId);
    } else {
      this._items$.next(
        this._items$.getValue().map(i =>
          i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i,
        ),
      );
    }
  }

  remove(productId: number): void {
    this._items$.next(
      this._items$.getValue().filter(i => i.product.id !== productId),
    );
  }

  getQuantity$(productId: number): Observable<number> {
    return this.items$.pipe(
      map(items => items.find(i => i.product.id === productId)?.quantity ?? 0),
    );
  }

  isInCart(productId: number): boolean {
    return this._items$.getValue().some(i => i.product.id === productId);
  }
}
