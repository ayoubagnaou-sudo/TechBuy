import '../../../test-setup';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { CategoryComponent } from './category.component';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ApiService } from '../../services/api.service';
import { Category } from '../../models/category.model';
import { Product } from '../../models/product.model';

describe('CategoryComponent', () => {
  let component: CategoryComponent;
  let fixture: ComponentFixture<CategoryComponent>;
  let apiSpy: jasmine.SpyObj<ApiService>;

  beforeEach(async () => {
    apiSpy = jasmine.createSpyObj('ApiService', ['getCategory']);
    const category = new Category({id: 1, name: 'Ordinateurs'});
    category.products = [new Product({id: 1, name: 'Macbook'})];
    apiSpy.getCategory.and.resolveTo(category);

    await TestBed.configureTestingModule({
      declarations: [CategoryComponent, ProductCardComponent],
      imports: [RouterTestingModule],
      providers: [
        {provide: ApiService, useValue: apiSpy},
        {provide: ActivatedRoute, useValue: {params: of({id: '1'})}}
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the category and its products', async () => {
    await fixture.whenStable();
    expect(component.category.name).toBe('Ordinateurs');
    expect(component.products.length).toBe(1);
  });
});
