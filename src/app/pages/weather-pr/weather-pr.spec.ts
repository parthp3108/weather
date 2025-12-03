import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeatherPr } from './weather-pr';

describe('WeatherPr', () => {
  let component: WeatherPr;
  let fixture: ComponentFixture<WeatherPr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherPr]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeatherPr);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
