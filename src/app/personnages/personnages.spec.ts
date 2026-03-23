import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Personnages } from './personnages';

describe('Personnages', () => {
  let component: Personnages;
  let fixture: ComponentFixture<Personnages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Personnages]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Personnages);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
