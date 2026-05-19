import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GisMap } from './gis-map';

describe('GisMap', () => {
  let component: GisMap;
  let fixture: ComponentFixture<GisMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GisMap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GisMap);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
