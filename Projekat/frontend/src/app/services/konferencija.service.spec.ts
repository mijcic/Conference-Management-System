import { TestBed } from '@angular/core/testing';

import { KonferencijaService } from './konferencija.service';

describe('KonferencijaService', () => {
  let service: KonferencijaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KonferencijaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
