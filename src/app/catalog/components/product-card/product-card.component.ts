import { Component, Input, Output, EventEmitter, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../../../models/product.model';
import { CartFacade } from '../../../services/cart.facade';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent implements OnInit {
  @Input() product!: Product;
  @Output() openDetail = new EventEmitter<Product>();

  private readonly cart = inject(CartFacade);

  quantity$!: Observable<number>;

  ngOnInit(): void {
    this.quantity$ = this.cart.getQuantity$(this.product.id);
  }

  add(event: Event): void {
    event.stopPropagation();
    this.cart.add(this.product);
  }

  increment(event: Event): void {
    event.stopPropagation();
    this.cart.increment(this.product.id);
  }

  decrement(event: Event): void {
    event.stopPropagation();
    this.cart.decrement(this.product.id);
  }

  get stockLabel(): string {
    if (this.product.stock === 0) return 'Sin stock';
    if (this.product.stock < 10) return `Últimas ${this.product.stock} uds`;
    return `Stock: ${this.product.stock}`;
  }

  get stockClass(): string {
    if (this.product.stock === 0) return 'chip--danger';
    if (this.product.stock < 10) return 'chip--warning';
    return 'chip--success';
  }
}
