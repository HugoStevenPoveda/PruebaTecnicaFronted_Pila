import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductApiService {
  private readonly base = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getProducts(): Observable<unknown> {
    return this.http.get(`${this.base}/products?limit=100`);
  }

  getProductById(id: number): Observable<unknown> {
    return this.http.get(`${this.base}/products/${id}`);
  }
}
