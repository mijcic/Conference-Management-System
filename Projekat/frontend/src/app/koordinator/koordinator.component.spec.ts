import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KoordinatorComponent } from './koordinator.component';

describe('KoordinatorComponent', () => {
  let component: KoordinatorComponent;
  let fixture: ComponentFixture<KoordinatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KoordinatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KoordinatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
