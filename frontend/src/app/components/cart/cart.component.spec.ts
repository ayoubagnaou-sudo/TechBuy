import '../../../test-setup';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { CartComponent } from './cart.component';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

describe('CartComponent', () => {
  let component: CartComponent;
  let fixture: ComponentFixture<CartComponent>;
  let apiSpy: jasmine.SpyObj<ApiService>;

  beforeEach(async () => {
    localStorage.clear();
    apiSpy = jasmine.createSpyObj('ApiService', ['getBestProducts']);
    apiSpy.getBestProducts.and.resolveTo([]);

    await TestBed.configureTestingModule({
      declarations: [CartComponent, ProductCardComponent],
      imports: [RouterTestingModule],
      providers: [{provide: ApiService, useValue: apiSpy}]
    }).compileComponents();

    fixture = TestBed.createComponent(CartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should compute the number of products and the total', () => {
    const product = new Product({id: 1, price: 100});
    product.quantity = 2;
    component.products = [product];

    expect(component.getNbProducts()).toBe(2);
    expect(component.getTotal()).toBe(200);
  });

  it('should remove a product from the cart', () => {
    const product = new Product({id: 1, price: 100});
    product.quantity = 1;
    component.products = [product];

    component.removeProduct(product);

    expect(component.products).toEqual([]);
  });
});
