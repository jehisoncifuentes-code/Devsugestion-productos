import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, startWith } from 'rxjs/operators';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ProductsService, Producto } from './Services/productos.service';
import { AlertService } from './Services/alert.service';
import { ProductListHelper } from './Services/product.list.helper';

@Component({
  standalone: true,
  selector: 'app-lista-productos',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './lista-productos.component.html',
  styleUrls: ['./lista-productos.component.scss']
})
export class ListaProductosComponent implements OnInit {

  buscar = new FormControl<string>('', { nonNullable: true });

  products: Producto[] = [];
  filtrarProductos: Producto[] = [];
  pagedProductos: Producto[] = [];

  menuAbiertoId: string | null = null;

  mostrarModalEliminar = false;
  productoAEliminar: Producto | null = null;
  errorEliminar = '';

  pageSizes = [5, 10, 20];
  pageSize = 5;
  currentPage = 1;

  constructor(
    private readonly productsService: ProductsService,
    private readonly alert: AlertService,
    private readonly listHelper: ProductListHelper
  ) {}

  ngOnInit(): void {

    this.productsService.getProducts().subscribe({
      next: (products: Producto[]) => {
        this.products = products;
        this.filtrarProductos = [...this.products];
        this.actualizarPaginacion();
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error cargando productos', err);
        this.alert.error('Error', 'No fue posible cargar los productos.');
      }
    });

    this.buscar.valueChanges
      .pipe(startWith(this.buscar.value), debounceTime(150))
      .subscribe(term => this.aplicarFiltro(term));
  }

  private aplicarFiltro(term: string): void {
    this.filtrarProductos = this.listHelper.filter(this.products, term);
    this.currentPage = 1;
    this.actualizarPaginacion();
  }

  private actualizarPaginacion(): void {
    const totalPages = this.totalPages;
    if (this.currentPage > totalPages) {
      this.currentPage = totalPages;
    }
    if (this.currentPage < 1) {
      this.currentPage = 1;
    }
    this.pagedProductos = this.listHelper.paginate(
      this.filtrarProductos,
      this.currentPage,
      this.pageSize
    );
  }

  get totalResults(): number {
    return this.filtrarProductos.length;
  }

  get totalPages(): number {
    return this.totalResults === 0
      ? 1
      : Math.ceil(this.totalResults / this.pageSize);
  }

  onPageSizeChange(size: number): void {
    this.pageSize = +size;
    this.currentPage = 1;
    this.actualizarPaginacion();
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.actualizarPaginacion();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.actualizarPaginacion();
    }
  }

  toggleMenu(id: string, event: MouseEvent): void {
    event.stopPropagation();
    this.menuAbiertoId = this.menuAbiertoId === id ? null : id;
  }

  abrirModalEliminar(producto: Producto): void {
    this.productoAEliminar = producto;
    this.errorEliminar = '';
    this.mostrarModalEliminar = true;
    this.menuAbiertoId = null;
  }

  cerrarModalEliminar(): void {
    this.mostrarModalEliminar = false;
    this.productoAEliminar = null;
    this.errorEliminar = '';
  }

  confirmarEliminar(): void {
    if (!this.productoAEliminar || !this.productoAEliminar.id) {
      this.errorEliminar = 'El producto seleccionado no tiene un identificador válido.';
      return;
    }

    this.productsService.deleteProduct(this.productoAEliminar.id).subscribe({
      next: () => {
        this.alert.success('Eliminado', 'El producto fue eliminado correctamente.');
        this.products = this.products.filter(p => p.id !== this.productoAEliminar!.id);
        this.filtrarProductos = this.filtrarProductos.filter(p => p.id !== this.productoAEliminar!.id);
        this.actualizarPaginacion();
        this.cerrarModalEliminar();
      },
      error: (err: HttpErrorResponse) => {
        const msg = err.status === 404
          ? 'El producto no existe en el servidor.'
          : 'Ocurrió un error inesperado.';
        this.alert.error('No se pudo eliminar', msg);
      }
    });
  }
}
