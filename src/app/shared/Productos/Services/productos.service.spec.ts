import { ProductsService, Producto } from './productos.service';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';

describe('ProductsService )', () => {
  let service: ProductsService;
  let httpMock: jest.Mocked<HttpClient>;

  beforeEach(() => {
    httpMock = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
    } as unknown as jest.Mocked<HttpClient>;

    service = new ProductsService(httpMock);
  });

  it('debe obtener la lista de productos', (done) => {
    const apiResponse = {
      data: [
        {
          id: 'P001',
          name: 'Producto Test',
          description: 'Desc test',
          logo: 'logo.png',
          date_release: '2024-01-01',
          date_revision: '2025-01-01',
        },
      ],
    };

    httpMock.get.mockReturnValue(of(apiResponse));

    service.getProducts().subscribe((products) => {
      expect(products.length).toBe(1);
      expect(products[0].id).toBe('P001');
      expect(products[0].releaseDate).toBe('2024-01-01');
      expect(httpMock.get).toHaveBeenCalledTimes(1);
      done();
    });
  });

  it('debe crear un producto', (done) => {
    const producto: Producto = {
      id: 'P123',
      name: 'Nuevo',
      description: 'Desc',
      logo: 'img.png',
      releaseDate: '2024-01-01',
      revisionDate: '2025-01-01',
    };

    httpMock.post.mockReturnValue(of(undefined));

    service.createProduct(producto).subscribe((res) => {
      expect(res).toBeUndefined();
      expect(httpMock.post).toHaveBeenCalledTimes(1);
      const [url, body] = httpMock.post.mock.calls[0];
      expect((body as any).id).toBe('P123');
      done();
    });
  });

  it('debe actualizar un producto', (done) => {
    const producto: Producto = {
      id: 'P123',
      name: 'Actualizado',
      description: 'Nueva desc',
      logo: 'img.png',
      releaseDate: '2024-01-01',
      revisionDate: '2025-01-01',
    };

    httpMock.put.mockReturnValue(of(undefined));

    service.updateProduct(producto).subscribe((res) => {
      expect(res).toBeUndefined();
      expect(httpMock.put).toHaveBeenCalledTimes(1);
      const [url, body] = httpMock.put.mock.calls[0];
      expect(url).toContain('/P123');
      expect((body as any).name).toBe('Actualizado');
      done();
    });
  });

  it('debe eliminar un producto', (done) => {
    httpMock.delete.mockReturnValue(of({ message: 'Producto eliminado' }));

    service.deleteProduct('P123').subscribe((res) => {
      expect(res.message).toBe('Producto eliminado');
      expect(httpMock.delete).toHaveBeenCalledTimes(1);
      const [url] = httpMock.delete.mock.calls[0];
      expect(url).toContain('/P123');
      done();
    });
  });

  it('debe verificar si existe un ID', (done) => {
    httpMock.get.mockReturnValue(of(true));

    service.verifyIdExists('P777').subscribe((exists) => {
      expect(exists).toBe(true);
      expect(httpMock.get).toHaveBeenCalledTimes(1);
      const [url] = httpMock.get.mock.calls[0];
      expect(url).toContain('/verification/P777');
      done();
    });
  });
});
