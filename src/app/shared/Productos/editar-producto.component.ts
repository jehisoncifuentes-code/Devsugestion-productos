import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormBuilder, ReactiveFormsModule,Validators,AbstractControl} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductsService, Producto } from './Services/productos.service';
import Swal from 'sweetalert2';

@Component({
  standalone: true,
  selector: 'app-editar-producto',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './editar-producto.component.html',
  styleUrls: ['./editar-producto.component.scss']
})
export class EditarProductoComponent implements OnInit {
      form: any; 


  private productId!: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private productsService: ProductsService,
    private router: Router
  ) { 
    this.form = this.fb.group({
    id: [{ value: '', disabled: true }, [Validators.required]],
    name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    logo: ['', [Validators.required]],
    releaseDate: ['', [Validators.required, this.fechaMinimaActual]],
    revisionDate: ['', [Validators.required]]
  });}

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id') ?? '';

    if (!this.productId) {
      Swal.fire({icon: 'error',title: 'Producto no válido',text: 'No se encontró el identificador del producto.'}).then(() => this.router.navigate(['/productos']));
      return;
    }

    this.productsService.getProducts().subscribe({
      next: productos => {
        const prod = productos.find(p => p.id === this.productId);
        if (!prod) {
          Swal.fire({icon: 'error',title: 'Producto no encontrado',text: 'El producto que intentas editar no existe.'}).then(() => this.router.navigate(['/productos']));
          return;
        }

        this.form.patchValue({
          id: prod.id,
          name: prod.name,
          description: prod.description,
          logo: prod.logo,
          releaseDate: prod.releaseDate,
          revisionDate: prod.revisionDate
        });
      },
      error: () => {
        Swal.fire({icon: 'error',title: 'Error',text: 'No fue posible cargar la información del producto.'}).then(() => this.router.navigate(['/productos']));
      }
    });
  }

  fechaMinimaActual(control: AbstractControl) {
    const raw = control.value;
    if (!raw) return null;
    const value = new Date(raw);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return value >= today ? null : { fechaInvalida: true };
  }

  onReleaseDateChange() {
    const raw = this.form.get('releaseDate')?.value ?? '';
    if (!raw) return;

    const release = new Date(raw);
    if (isNaN(release.getTime())) return;

    const revision = new Date(release);
    revision.setFullYear(revision.getFullYear() + 1);

    this.form.patchValue({
      revisionDate: revision.toISOString().slice(0, 10)
    });
  }

  submitForm() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      Swal.fire({icon: 'warning',title: 'Formulario incompleto',text: 'Por favor revisa los campos marcados en rojo.' });
      return;
    }

    const raw = this.form.getRawValue(); 
    const actualizado: Producto = {
      id: this.productId,
      name: raw.name!,
      description: raw.description!,
      logo: raw.logo!,
      releaseDate: raw.releaseDate!,
      revisionDate: raw.revisionDate!
    };

    this.productsService.updateProduct(actualizado).subscribe({
      next: () => {
        Swal.fire({icon: 'success',title: 'Producto actualizado',text: `El producto "${actualizado.name}" fue actualizado correctamente.`}).then(() => this.router.navigate(['/productos']));
      },
      error: () => {
        Swal.fire({icon: 'error',title: 'Error',text: 'Ocurrió un error al actualizar el producto.'});
      }
    });
  }

  cancelar() {
    this.router.navigate(['/productos']);
  }
}
