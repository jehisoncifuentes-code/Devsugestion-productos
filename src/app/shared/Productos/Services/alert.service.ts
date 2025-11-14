import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon } from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class AlertService {

  private show(
    icon: SweetAlertIcon,
    title: string,
    text: string,
    confirmButtonColor: string
  ) {
    return Swal.fire({
      icon,
      title,
      text,
      confirmButtonColor
    });
  }

  success(title: string, text: string) {
    return this.show('success', title, text, '#3b82f6');
  }

  error(title: string, text: string) {
    return this.show('error', title, text, '#ef4444');
  }

  warning(title: string, text: string) {
    return this.show('warning', title, text, '#f59e0b');
  }
}