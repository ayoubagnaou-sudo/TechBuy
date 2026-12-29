import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';

import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContactComponent],
      imports: [ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not send an invalid form', () => {
    component.send();
    expect(component.success).toBeFalse();
  });

  it('should send a valid form', () => {
    component.form.setValue({name: 'Ayoub', email: 'ayoub@example.com', message: 'Bonjour'});
    component.send();
    expect(component.success).toBeTrue();
  });
});
