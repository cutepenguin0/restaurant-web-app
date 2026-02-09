import { TestBed } from '@angular/core/testing';

import { LayoutRestaurantService } from './layout-restaurant.service';

describe('LayoutRestaurantService', () => {
  let service: LayoutRestaurantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LayoutRestaurantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
