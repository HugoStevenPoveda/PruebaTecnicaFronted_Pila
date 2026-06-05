import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ProductApiService } from './product-api.service';
import { ProductMapper } from './product.mapper';
import { Product } from '../models/product.model';
import { ProductDetail } from '../models/product-detail.model';

export type SortField = 'price' | 'rating';
export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

@Injectable({ providedIn: 'root' })
export class ProductFacade {
  private allProducts: Product[] = [];
  private currentSort: SortConfig = { field: 'price', direction: 'asc' };
  private currentCategory: string | null = null;

  private readonly _products$ = new BehaviorSubject<Product[]>([]);
  private readonly _loading$ = new BehaviorSubject<boolean>(false);
  private readonly _categories$ = new BehaviorSubject<string[]>([]);

  readonly products$ = this._products$.asObservable();
  readonly loading$ = this._loading$.asObservable();
  readonly categories$ = this._categories$.asObservable();

  constructor(private api: ProductApiService, private mapper: ProductMapper) {}

  load(): void {
    if (this.allProducts.length > 0) return;
    this._loading$.next(true);
    this.api.getProducts().subscribe({
      next: (raw) => {
        this.allProducts = this.mapper.toProductList(raw);
        const cats = [...new Set(this.allProducts.map(p => p.category))].sort();
        this._categories$.next(cats);
        this._products$.next(this.applyFilters());
        this._loading$.next(false);
      },
      error: () => this._loading$.next(false),
    });
  }

  sort(config: SortConfig): void {
    this.currentSort = config;
    this._products$.next(this.applyFilters());
  }

  filterByCategory(category: string | null): void {
    this.currentCategory = category;
    this._products$.next(this.applyFilters());
  }

  getDetail(id: number): Observable<ProductDetail> {
    return this.api.getProductById(id).pipe(
      map(raw => this.mapper.toProductDetail(raw)),
    );
  }

  private applyFilters(): Product[] {
    let list = this.allProducts;
    if (this.currentCategory) {
      list = list.filter(p => p.category === this.currentCategory);
    }
    return this.applySorting(list);
  }

  private applySorting(products: Product[]): Product[] {
    const { field, direction } = this.currentSort;
    return [...products].sort((a, b) => {
      const diff = a[field] - b[field];
      return direction === 'asc' ? diff : -diff;
    });
  }
}
