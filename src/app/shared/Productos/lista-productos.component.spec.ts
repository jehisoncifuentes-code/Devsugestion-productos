import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaProductosComponent } from './lista-productos.component';
import { ProductsService, Producto } from './Services/productos.service';
import { of, throwError } from 'rxjs';
import { RouterModule } from '@angular/router';
import { AlertService } from './Services/alert.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

describe('ListaProductosComponent (Jest)', () => {

  let component: ListaProductosComponent;
  let fixture: ComponentFixture<ListaProductosComponent>;

  let mockService: jest.Mocked<ProductsService>;
  let mockAlert: jest.Mocked<AlertService>;

  const productosMock: Producto[] = [
    { id: 'P0001', name: 'Producto A', description: 'Desc A', logo: 'a.png', releaseDate: '2024-01-01', revisionDate: '2025-01-01' },
    { id: 'P0002', name: 'Producto B', description: 'Desc B', logo: 'b.png', releaseDate: '2024-02-02', revisionDate: '2025-02-02' }
  ];

  beforeEach(async () => {
    mockService = {
      getProducts: jest.fn(),
      deleteProduct: jest.fn(),
    } as unknown as jest.Mocked<ProductsService>;

    mockAlert = {
      success: jest.fn(),
      error: jest.fn(),
      warning: jest.fn(),
    } as unknown as jest.Mocked<AlertService>;

    mockService.getProducts.mockReturnValue(of(productosMock));

    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        ReactiveFormsModule,
        FormsModule,
        RouterModule.forRoot([])
      ],
      providers: [
        { provide: ProductsService, useValue: mockService },
        { provide: AlertService, useValue: mockAlert }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ListaProductosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe cargar productos', () => {
    expect(component.products.length).toBe(2);
  });

  it('debe filtrar productos', () => {
    component.buscar.setValue('Producto A');
    expect(component.filtrarProductos.length).toBe(1);
  });

  it('debe abrir y cerrar menú contextual', () => {
    component.toggleMenu('P0001', new MouseEvent('click'));
    expect(component.menuAbiertoId).toBe('P0001');

    component.toggleMenu('P0001', new MouseEvent('click'));
    expect(component.menuAbiertoId).toBeNull();
  });

  it('debe abrir modal eliminar', () => {
    component.abrirModalEliminar(productosMock[0]);
    expect(component.mostrarModalEliminar).toBe(true);
  });

  it('debe eliminar un producto', () => {
    mockService.deleteProduct.mockReturnValue(of({ message: 'ok' }));

    component.abrirModalEliminar(productosMock[0]);
    component.confirmarEliminar();

    expect(mockService.deleteProduct).toHaveBeenCalledWith('P0001');
  });

  it('debe manejar error en eliminar', () => {
    mockService.deleteProduct.mockReturnValue(throwError(() => ({ status: 500 })));

    component.abrirModalEliminar(productosMock[0]);
    component.confirmarEliminar();

    expect(mockAlert.error).toHaveBeenCalled();
  });
});
