import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { Product } from '../models/product.model';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should return an empty cart when nothing is stored', () => {
    expect(service.getCart()).toEqual([]);
  });

  it('should return an empty cart when stored value is corrupted', () => {
    localStorage.setItem('cart', 'not-json');
    expect(service.getCart()).toEqual([]);
  });

  it('should add a new product to the cart', () => {
    const product = new Product({id: 1, name: 'Écran', price: 400});
    product.quantity = 1;

    const cart = service.addProductToCart(product);

    expect(cart.length).toBe(1);
    expect(service.getCart()[0].id).toBe(1);
  });

  it('should increment quantity when the product is already in the cart', () => {
    const product = new Product({id: 1, name: 'Écran', price: 400});
    product.quantity = 1;
    service.addProductToCart(product);
    service.addProductToCart(product);

    const cart = service.getCart();
    expect(cart.length).toBe(1);
    expect(cart[0].quantity).toBe(2);
  });

  it('should remove a product from the cart', () => {
    const product = new Product({id: 1, name: 'Écran', price: 400});
    product.quantity = 1;
    service.addProductToCart(product);

    const cart = service.removeProductFromCart(product);

    expect(cart).toEqual([]);
    expect(service.getCart()).toEqual([]);
  });

  it('should clear the cart', () => {
    localStorage.setItem('cart', '[{"id":1}]');

    service.deleteCart();

    expect(localStorage.getItem('cart')).toBeNull();
  });
});
