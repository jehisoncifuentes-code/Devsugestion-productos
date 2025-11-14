export type SweetAlertIcon =
  | 'success'
  | 'error'
  | 'warning'
  | 'info'
  | 'question';

export const fire = jest.fn();

const Swal = { fire };

export default Swal;