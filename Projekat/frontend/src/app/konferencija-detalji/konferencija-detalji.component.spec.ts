import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KonferencijaDetaljiComponent } from './konferencija-detalji.component';

describe('KonferencijaDetaljiComponent', () => {
  let component: KonferencijaDetaljiComponent;
  let fixture: ComponentFixture<KonferencijaDetaljiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KonferencijaDetaljiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KonferencijaDetaljiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
