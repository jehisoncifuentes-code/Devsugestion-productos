import { Injectable } from '@angular/core';
import { Producto } from './productos.service';

@Injectable({ providedIn: 'root' })
export class ProductListHelper {

  normalize(value: string | null | undefined): string {
    return (value ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '');
  }

  filter(products: Producto[], term: string): Producto[] {
    const t = this.normalize(term);

    return products.filter(p =>
      this.normalize(`${p.name} ${p.description} ${p.releaseDate} ${p.revisionDate}`)
        .includes(t)
    );
  }

  paginate<T>(items: T[], page: number, pageSize: number): T[] {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }
}