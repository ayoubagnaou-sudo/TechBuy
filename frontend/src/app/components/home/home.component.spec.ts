import '../../../test-setup';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { HomeComponent } from './home.component';
import { ApiService } from '../../services/api.service';
import { ProductCardComponent } from '../product-card/product-card.component';
import { PromiseComponent } from '../promise/promise.component';
import { Product } from '../../models/product.model';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let apiSpy: jasmine.SpyObj<ApiService>;

  beforeEach(async () => {
    apiSpy = jasmine.createSpyObj('ApiService', ['getBestProducts', 'getSuggestedProducts']);
    apiSpy.getBestProducts.and.resolveTo([new Product({id: 1, name: 'Best'})]);
    apiSpy.getSuggestedProducts.and.resolveTo([new Product({id: 2, name: 'Suggested'})]);

    await TestBed.configureTestingModule({
      declarations: [HomeComponent, ProductCardComponent, PromiseComponent],
      imports: [RouterTestingModule],
      providers: [{provide: ApiService, useValue: apiSpy}]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load best and suggested products', async () => {
    await fixture.whenStable();
    expect(component.bestProducts.length).toBe(1);
    expect(component.suggestedProducts.length).toBe(1);
  });
});
