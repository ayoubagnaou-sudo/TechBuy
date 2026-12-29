import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';

import { OrderComponent } from './order.component';
import { CartService } from '../../services/cart.service';

describe('OrderComponent', () => {
  let component: OrderComponent;
  let fixture: ComponentFixture<OrderComponent>;
  let cartSpy: jasmine.SpyObj<CartService>;
  let router: Router;

  beforeEach(async () => {
    cartSpy = jasmine.createSpyObj('CartService', ['deleteCart']);

    await TestBed.configureTestingModule({
      declarations: [OrderComponent],
      imports: [ReactiveFormsModule, RouterTestingModule],
      providers: [{provide: CartService, useValue: cartSpy}]
    }).compileComponents();

    fixture = TestBed.createComponent(OrderComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should reject an invalid postal code', () => {
    component.form.setValue({name: 'Ayoub', address: '1 rue', city: 'Nîmes', zipcode: 'abc', email: 'a@b.fr'});
    expect(component.form.valid).toBeFalse();
  });

  it('should clear the cart and navigate to thanks on valid submit', () => {
    const navigateSpy = spyOn(router, 'navigate');
    component.form.setValue({name: 'Ayoub', address: '1 rue', city: 'Nîmes', zipcode: '30900', email: 'a@b.fr'});

    component.send();

    expect(cartSpy.deleteCart).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/thanks']);
  });
});
