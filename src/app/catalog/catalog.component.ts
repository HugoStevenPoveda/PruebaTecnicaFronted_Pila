import { Component, OnInit, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Product } from '../models/product.model';
import { ProductFacade, SortConfig } from '../services/product.facade';
import { ProductDetailComponent } from '../product-detail/product-detail.component';

interface SortOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss'],
})
export class CatalogComponent implements OnInit {
  private readonly facade = inject(ProductFacade);
  private readonly dialog = inject(MatDialog);

  readonly products$ = this.facade.products$;
  readonly loading$ = this.facade.loading$;
  readonly categories$ = this.facade.categories$;

  readonly sortOptions: SortOption[] = [
    { label: 'Precio: menor a mayor',        value: 'price_asc'   },
    { label: 'Precio: mayor a menor',        value: 'price_desc'  },
    { label: 'Calificación: mayor a menor',  value: 'rating_desc' },
    { label: 'Calificación: menor a mayor',  value: 'rating_asc'  },
  ];

  selectedSort = this.sortOptions[0].value;
  selectedCategory: string | null = null;

  ngOnInit(): void {
    this.facade.load();
  }

  onSortChange(): void {
    const [field, direction] = this.selectedSort.split('_') as [SortConfig['field'], SortConfig['direction']];
    this.facade.sort({ field, direction });
  }

  onCategoryChange(): void {
    this.facade.filterByCategory(this.selectedCategory);
  }

  openDetail(product: Product): void {
    this.dialog.open(ProductDetailComponent, {
      data: { productId: product.id },
      width: '720px',
      maxWidth: '96vw',
      maxHeight: '90vh',
      panelClass: 'pila-dialog',
    });
  }
}
