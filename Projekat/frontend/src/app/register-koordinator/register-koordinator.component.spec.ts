import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterKoordinatorComponent } from './register-koordinator.component';

describe('RegisterKoordinatorComponent', () => {
  let component: RegisterKoordinatorComponent;
  let fixture: ComponentFixture<RegisterKoordinatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterKoordinatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterKoordinatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
