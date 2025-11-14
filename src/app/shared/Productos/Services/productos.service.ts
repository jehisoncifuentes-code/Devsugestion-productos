import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface Producto {
  id: string;
  logo: string;
  name: string;
  description: string;
  releaseDate: string;
  revisionDate: string;
}

interface ProductoApi {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}

interface ProductsResponse {
  data: ProductoApi[];
}

@Injectable({ providedIn: 'root' })
export class ProductsService {

  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  private mapToProducto(api: ProductoApi): Producto {
    return {
      id: api.id,
      name: api.name,
      description: api.description,
      logo: api.logo,
      releaseDate: api.date_release,
      revisionDate: api.date_revision
    };
  }


  getProducts(): Observable<Producto[]> {
    return this.http.get<ProductsResponse>(this.baseUrl).pipe(map(resp => resp.data.map(p => this.mapToProducto(p)))
    );
  }


  validateProducts(producto: Producto): Observable<Producto[]> {
    return this.http.get<ProductsResponse>(`${this.baseUrl}/${producto.id}`).pipe(map(resp => resp.data.map(p => this.mapToProducto(p))));
  }


  createProduct(producto: Producto): Observable<void> {
    const body = this.mapToApi(producto);
    return this.http.post<void>(this.baseUrl, body);
  }

  private mapToApi(p: Producto) {
    return {
      id: p.id,
      name: p.name,
      description: p.description,
      logo: p.logo,
      date_release: p.releaseDate,
      date_revision: p.revisionDate
    };
  }


  updateProduct(producto: Producto): Observable<void> {
    const body = this.mapToApi(producto);

    return this.http.put<void>(`${this.baseUrl}/${producto.id}`, body);
  }


  deleteProduct(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/${id}`);
  }


  verifyIdExists(id: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.baseUrl}/verification/${id}`);
  }
}
