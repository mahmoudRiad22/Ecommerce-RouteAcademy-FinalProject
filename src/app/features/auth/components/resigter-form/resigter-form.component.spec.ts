import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResigterFormComponent } from './resigter-form.component';

describe('ResigterFormComponent', () => {
  let component: ResigterFormComponent;
  let fixture: ComponentFixture<ResigterFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResigterFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResigterFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
