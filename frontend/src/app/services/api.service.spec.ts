import { TestBed } from '@angular/core/testing';
import { ApiService } from './api.service';

describe('ApiService', () => {
  let service: ApiService;
  let fetchSpy: jasmine.Spy;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiService);
    fetchSpy = spyOn(window, 'fetch');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch the product list', async () => {
    fetchSpy.and.resolveTo(new Response(JSON.stringify([{id: 1}]), {status: 200}));

    const products = await service.getProducts();

    expect(products).toEqual([{id: 1}] as never);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const calledUrl = fetchSpy.calls.mostRecent().args[0] as URL;
    expect(calledUrl.toString()).toContain('/products');
  });

  it('should append the category filter to the url', async () => {
    fetchSpy.and.resolveTo(new Response(JSON.stringify([]), {status: 200}));

    await service.getProducts(3);

    const calledUrl = fetchSpy.calls.mostRecent().args[0] as URL;
    expect(calledUrl.searchParams.get('category')).toBe('3');
  });

  it('should reject when the server responds with an error', async () => {
    fetchSpy.and.resolveTo(new Response('Erreur', {status: 500}));

    await expectAsync(service.getProduct(1)).toBeRejected();
  });

  it('should request a single product by id', async () => {
    fetchSpy.and.resolveTo(new Response(JSON.stringify({id: 5}), {status: 200}));

    const product = await service.getProduct(5);

    expect(product).toEqual({id: 5} as never);
    const calledUrl = fetchSpy.calls.mostRecent().args[0] as URL;
    expect(calledUrl.toString()).toContain('/products/5');
  });

  it('should request the best products', async () => {
    fetchSpy.and.resolveTo(new Response(JSON.stringify([]), {status: 200}));
    await service.getBestProducts();
    const calledUrl = fetchSpy.calls.mostRecent().args[0] as URL;
    expect(calledUrl.toString()).toContain('/products/best');
  });

  it('should request the categories', async () => {
    fetchSpy.and.resolveTo(new Response(JSON.stringify([]), {status: 200}));
    await service.getCategories();
    const calledUrl = fetchSpy.calls.mostRecent().args[0] as URL;
    expect(calledUrl.toString()).toContain('/categories');
  });
});
