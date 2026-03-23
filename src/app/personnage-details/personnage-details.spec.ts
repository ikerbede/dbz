import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonnageDetails } from './personnage-details';

describe('PersonnageDetails', () => {
  let component: PersonnageDetails;
  let fixture: ComponentFixture<PersonnageDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonnageDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonnageDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
