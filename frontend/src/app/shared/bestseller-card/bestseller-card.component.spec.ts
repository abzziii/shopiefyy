import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BestsellerCardComponent } from './bestseller-card.component';

describe('BestsellerCardComponent', () => {
  let component: BestsellerCardComponent;
  let fixture: ComponentFixture<BestsellerCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BestsellerCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BestsellerCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
