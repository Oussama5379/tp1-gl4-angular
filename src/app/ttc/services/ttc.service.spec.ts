import { TestBed } from '@angular/core/testing';

import { TtcService } from './ttc.service';

describe('TtcService', () => {
  let service: TtcService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TtcService);
  });

  it('should return the discount rate for each tier', () => {
    expect(service.getDiscountRate(9)).toBe(0);
    expect(service.getDiscountRate(10)).toBe(0.2);
    expect(service.getDiscountRate(15)).toBe(0.2);
    expect(service.getDiscountRate(16)).toBe(0.3);
  });

  it('should compute the tva amount', () => {
    expect(service.getTvaAmount(100, 18)).toBe(18);
  });
});
