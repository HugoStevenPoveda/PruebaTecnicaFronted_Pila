import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ProductDetail } from '../models/product-detail.model';
import { ProductFacade } from '../services/product.facade';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss'],
})
export class ProductDetailComponent implements OnInit {
  product?: ProductDetail;
  loading = true;
  error = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) private data: { productId: number },
    private dialogRef: MatDialogRef<ProductDetailComponent>,
    private facade: ProductFacade,
  ) {}

  ngOnInit(): void {
    this.facade.getDetail(this.data.productId).subscribe({
      next: (p) => { this.product = p; this.loading = false; },
      error: () => { this.error = true; this.loading = false; },
    });
  }

  close(): void {
    this.dialogRef.close();
  }
}
