import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgetPasswrodFormComponent } from './forget-passwrod-form.component';

describe('ForgetPasswrodFormComponent', () => {
  let component: ForgetPasswrodFormComponent;
  let fixture: ComponentFixture<ForgetPasswrodFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForgetPasswrodFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForgetPasswrodFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
