import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TtcComponent } from './ttc.component';

describe('TtcComponent', () => {
  let component: TtcComponent;
  let fixture: ComponentFixture<TtcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TtcComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TtcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should have default values', () => {
    expect(component.quantity()).toBe(1);
    expect(component.unitPrice()).toBe(0);
    expect(component.tva()).toBe(18);
    expect(component.priceTTC()).toBe(0);
  });

  it('should compute TTC without discount', () => {
    component.quantity.set(2);
    component.unitPrice.set(100);
    expect(component.priceTTC()).toBe(236);
  });

  it('should apply 20% discount between 10 and 15 pieces', () => {
    component.quantity.set(10);
    component.unitPrice.set(10);
    expect(component.discountRate()).toBe(0.2);
    expect(component.priceTTC()).toBeCloseTo(94.4);
  });

  it('should apply 30% discount above 15 pieces', () => {
    component.quantity.set(16);
    component.unitPrice.set(10);
    expect(component.discountRate()).toBe(0.3);
    expect(component.priceTTC()).toBeCloseTo(132.16);
  });
});
