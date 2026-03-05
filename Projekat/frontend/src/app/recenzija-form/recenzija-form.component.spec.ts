import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecenzijaFormComponent } from './recenzija-form.component';

describe('RecenzijaFormComponent', () => {
  let component: RecenzijaFormComponent;
  let fixture: ComponentFixture<RecenzijaFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecenzijaFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecenzijaFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
