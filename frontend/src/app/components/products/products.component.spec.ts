import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { ProductsComponent } from './products.component';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ApiService } from '../../services/api.service';

describe('ProductsComponent', () => {
  let component: ProductsComponent;
  let fixture: ComponentFixture<ProductsComponent>;
  let apiSpy: jasmine.SpyObj<ApiService>;

  beforeEach(async () => {
    apiSpy = jasmine.createSpyObj('ApiService', ['getCategories']);
    apiSpy.getCategories.and.resolveTo([]);

    await TestBed.configureTestingModule({
      declarations: [ProductsComponent, ProductCardComponent],
      imports: [RouterTestingModule],
      providers: [{provide: ApiService, useValue: apiSpy}]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load categories on init', async () => {
    await fixture.whenStable();
    expect(apiSpy.getCategories).toHaveBeenCalled();
  });
});
