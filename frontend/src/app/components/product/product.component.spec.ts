import '../../../test-setup';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { of } from 'rxjs';

import { ProductComponent } from './product.component';
import { ProductCardComponent } from '../product-card/product-card.component';
import { PromiseComponent } from '../promise/promise.component';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

describe('ProductComponent', () => {
  let component: ProductComponent;
  let fixture: ComponentFixture<ProductComponent>;
  let apiSpy: jasmine.SpyObj<ApiService>;
  let cartSpy: jasmine.SpyObj<CartService>;

  beforeEach(async () => {
    apiSpy = jasmine.createSpyObj('ApiService', ['getBestProducts', 'getProduct']);
    cartSpy = jasmine.createSpyObj('CartService', ['addProductToCart']);
    apiSpy.getBestProducts.and.resolveTo([]);
    apiSpy.getProduct.and.resolveTo(new Product({id: 1, name: 'Écran 24"', price: 400, description: '<p>Test</p>'}));

    await TestBed.configureTestingModule({
      declarations: [ProductComponent, ProductCardComponent, PromiseComponent],
      imports: [RouterTestingModule],
      providers: [
        {provide: ApiService, useValue: apiSpy},
        {provide: CartService, useValue: cartSpy},
        {provide: ActivatedRoute, useValue: {params: of({id: '1'})}}
      ]
    }).compileComponents();

    spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);

    fixture = TestBed.createComponent(ProductComponent);
    component = fixture.componentInstance;
    component.product = new Product({id: 1, name: 'Écran 24"', price: 400, description: '<p>Test</p>'});
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the product from the route parameter', async () => {
    await fixture.whenStable();
    expect(apiSpy.getProduct).toHaveBeenCalledWith(1);
  });

  it('should add the product to the cart', () => {
    component.addToCart();
    expect(cartSpy.addProductToCart).toHaveBeenCalled();
  });

  it('should cycle through the slider images', () => {
    component.imageToShow = 3;
    component.next();
    expect(component.imageToShow).toBe(1);
    component.prev();
    expect(component.imageToShow).toBe(3);
  });
});
