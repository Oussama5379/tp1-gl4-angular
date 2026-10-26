import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ttc2Component } from './ttc2.component';

describe('Ttc2Component', () => {
  let component: Ttc2Component;
  let fixture: ComponentFixture<Ttc2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ttc2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ttc2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
