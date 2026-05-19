import { TestBed } from '@angular/core/testing';

import { Gis } from './gis';

describe('Gis', () => {
  let service: Gis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Gis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
