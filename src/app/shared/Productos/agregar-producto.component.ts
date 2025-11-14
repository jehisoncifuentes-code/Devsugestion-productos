import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ReactiveFormsModule,FormBuilder,Validators,AbstractControl,FormGroup,FormControl} from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ProductsService, Producto } from './Services/productos.service';
import { AlertService } from './Services/alert.service';

type ProductoForm = {
  id: FormControl<string | null>;
  name: FormControl<string | null>;
  description: FormControl<string | null>;
  logo: FormControl<string | null>;
  releaseDate: FormControl<string | null>;
  revisionDate: FormControl<string | null>;
};

@Component({
  standalone: true,
  selector: 'app-agregar-producto',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './agregar-producto.component.html',
  styleUrls: ['./agregar-producto.component.scss']
})
export class AgregarProductoComponent {

  form: FormGroup<ProductoForm>;

  constructor(
    private readonly fb: FormBuilder,
    private readonly productsService: ProductsService,
    private readonly router: Router,
    private readonly alert: AlertService
  ) {
    this.form = this.fb.group<ProductoForm>({
      id: this.fb.control<string | null>('', {
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(10)],nonNullable: false}),
      name: this.fb.control<string | null>('', {validators: [Validators.required, Validators.minLength(5), Validators.maxLength(100)],nonNullable: false}),
      description: this.fb.control<string | null>('', {validators: [Validators.required, Validators.minLength(10), Validators.maxLength(200)],nonNullable: false}),
      logo: this.fb.control<string | null>('', {validators: [Validators.required],nonNullable: false}),
      releaseDate: this.fb.control<string | null>('', {validators: [Validators.required, this.fechaMinimaActual.bind(this)],nonNullable: false}),
      revisionDate: this.fb.control<string | null>({ value: this.today(), disabled: true },{ validators: [Validators.required], nonNullable: false })
    });
  }

  fechaMinimaActual(control: AbstractControl) {
    const value = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return value >= today ? null : { fechaInvalida: true };
  }

  onReleaseDateChange(): void {
    const raw = this.form.controls.releaseDate.value ?? '';
    if (!raw) { return; }

    const release = new Date(raw);
    if (isNaN(release.getTime())) { return; }

    const revision = new Date(release);
    revision.setFullYear(revision.getFullYear() + 1);

    this.form.patchValue({
      revisionDate: revision.toISOString().slice(0, 10)
    });
  }

  resetForm(): void {
    this.form.reset();
    this.form.patchValue({
      revisionDate: this.today()
    });
  }


  submitForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.alert.warning('Formulario incompleto','Por favor revisa los campos marcados en rojo.');
      return;
    }

    const idControl = this.form.controls.id;
    const id = idControl.value as string;

    this.productsService.verifyIdExists(id).subscribe({
      next: (existe: boolean) => {
        if (existe) {
          // marcar error en el control
          const errors = idControl.errors || {};
          errors['idDuplicado'] = true;
          idControl.setErrors(errors);
          idControl.markAsTouched();

          this.alert.error('ID ya existe',`El ID "${id}" ya está registrado. Ingresa uno diferente.`);
          return;
        }

        const nuevoProducto = this.buildProductoFromForm();

        this.productsService.createProduct(nuevoProducto).subscribe({
          next: () => {
            this.alert.success('Producto creado',`El producto "${nuevoProducto.name}" fue creado exitosamente.`).then(() => {this.router.navigate(['/productos']);});
          },
          error: (_err: HttpErrorResponse) => {
            this.alert.error('Error al crear producto','Ocurrió un error al crear el producto. Intenta nuevamente.'
            );
          }
        });
      },
      error: (_err: HttpErrorResponse) => {this.alert.error('Error de verificación','No fue posible verificar el ID del producto.');
      }
    });
  }


  private buildProductoFromForm(): Producto {
    const raw = this.form.getRawValue();

    return {
      id: raw.id ?? '',
      name: raw.name ?? '',
      description: raw.description ?? '',
      logo: raw.logo ?? '',
      releaseDate: raw.releaseDate ?? '',
      revisionDate: raw.revisionDate ?? ''
    };
  }

  private today(): string {
    const d = new Date();
    return d.toISOString().substring(0, 10);
  }
}
