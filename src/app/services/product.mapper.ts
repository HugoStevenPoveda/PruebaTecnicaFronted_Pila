import { Injectable } from '@angular/core';
import { ProductSchema, ProductsResponseSchema } from '../schemas/product.schema';
import { Product } from '../models/product.model';
import { ProductDetail } from '../models/product-detail.model';

@Injectable({ providedIn: 'root' })
export class ProductMapper {

  toProductList(raw: unknown): Product[] {
    const parsed = ProductsResponseSchema.parse(raw);
    return parsed.products.map(p => ({
      id: p.id,
      title: p.title,
      price: p.price,
      category: p.category,
      stock: p.stock,
      rating: p.rating,
      images: p.images,
      thumbnail: p.thumbnail,
    }));
  }

  toProductDetail(raw: unknown): ProductDetail {
    const p = ProductSchema.parse(raw);
    return {
      id: p.id,
      title: p.title,
      price: p.price,
      category: p.category,
      stock: p.stock,
      rating: p.rating,
      images: p.images,
      thumbnail: p.thumbnail,
      description: p.description,
      dimensions: {
        width: p.dimensions.width,
        height: p.dimensions.height,
        depth: p.dimensions.depth,
      },
      reviews: p.reviews.map(r => ({
        rating: r.rating,
        comment: r.comment,
        date: r.date,
        reviewerName: r.reviewerName,
      })),
    };
  }
}
