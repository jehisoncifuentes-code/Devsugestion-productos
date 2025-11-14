import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgregarProductoComponent } from './agregar-producto.component';
import { ProductsService } from './Services/productos.service';
import { AlertService } from './Services/alert.service';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { Router } from '@angular/router';

describe('AgregarProductoComponent (Jest)', () => {

  let component: AgregarProductoComponent;
  let fixture: ComponentFixture<AgregarProductoComponent>;

  let mockService: jest.Mocked<ProductsService>;
  let mockAlert: jest.Mocked<AlertService>;
  let mockRouter: jest.Mocked<Router>;

  const fechaFuturaISO = (): string => {
    const d = new Date();
    d.setDate(d.getDate() + 1);          // mañana
    return d.toISOString().substring(0, 10);
  };

  beforeEach(async () => {

    mockService = {
      verifyIdExists: jest.fn(),
      createProduct: jest.fn()
    } as unknown as jest.Mocked<ProductsService>;

    mockAlert = {
      success: jest.fn(),
      error: jest.fn(),
      warning: jest.fn()
    } as unknown as jest.Mocked<AlertService>;

    mockRouter = {
      navigate: jest.fn()
    } as unknown as jest.Mocked<Router>;

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, AgregarProductoComponent],
      providers: [
        { provide: ProductsService, useValue: mockService },
        { provide: AlertService, useValue: mockAlert },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AgregarProductoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // -------------------------------------------------------------------
  it('formulario debe iniciar inválido', () => {
    expect(component.form.invalid).toBe(true);
  });

  // -------------------------------------------------------------------
  it('fecha mínima debe invalidar fechas menores a hoy', () => {
    const ctrl = component.form.controls['releaseDate'];
    ctrl.setValue('1990-01-01');     // fecha vieja
    expect(ctrl.invalid).toBe(true);
  });

  // -------------------------------------------------------------------
  it('debe marcar error si el ID ya existe', () => {
    mockService.verifyIdExists.mockReturnValue(of(true));

    const fecha = fechaFuturaISO();

    component.form.controls['id'].setValue('P0001');
    component.form.controls['name'].setValue('Nombre válido');
    component.form.controls['description'].setValue('Descripción suficiente');
    component.form.controls['logo'].setValue('logo.png');
    component.form.controls['releaseDate'].setValue(fecha);

    component.onReleaseDateChange(); // calcula revisionDate
    component.submitForm();

    expect(mockService.verifyIdExists).toHaveBeenCalledWith('P0001');
    expect(mockAlert.error).toHaveBeenCalled();
  });

  // -------------------------------------------------------------------
  it('debe crear correctamente un producto', () => {
    mockService.verifyIdExists.mockReturnValue(of(false));
    mockService.createProduct.mockReturnValue(of(undefined));

    const fecha = fechaFuturaISO();

    component.form.controls['id'].setValue('P10000');
    component.form.controls['name'].setValue('Nombre válido');
    component.form.controls['description'].setValue('Descripción suficiente');
    component.form.controls['logo'].setValue('logo.png');
    component.form.controls['releaseDate'].setValue(fecha);

    component.onReleaseDateChange();
    component.submitForm();

    expect(mockService.verifyIdExists).toHaveBeenCalledWith('P10000');
    expect(mockService.createProduct).toHaveBeenCalled();
    expect(mockAlert.success).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/productos']);
  });

  // -------------------------------------------------------------------
  it('maneja error en creación', () => {
    mockService.verifyIdExists.mockReturnValue(of(false));
    mockService.createProduct.mockReturnValue(throwError(() => ({})));

    const fecha = fechaFuturaISO();

    component.form.controls['id'].setValue('P20000');
    component.form.controls['name'].setValue('Nombre válido');
    component.form.controls['description'].setValue('Descripción suficiente');
    component.form.controls['logo'].setValue('logo.png');
    component.form.controls['releaseDate'].setValue(fecha);

    component.onReleaseDateChange();
    component.submitForm();

    expect(mockService.verifyIdExists).toHaveBeenCalledWith('P20000');
    expect(mockAlert.error).toHaveBeenCalled();
  });

});
