import { Product } from './product.model';

export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
}

export interface ProductDetail extends Product {
  description: string;
  dimensions: ProductDimensions;
  reviews: ProductReview[];
}
