import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeSayan } from './liste-sayan';

describe('ListeSayan', () => {
  let component: ListeSayan;
  let fixture: ComponentFixture<ListeSayan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeSayan]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeSayan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
