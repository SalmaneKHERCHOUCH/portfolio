import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scolaires } from './scolaires';

describe('Scolaires', () => {
  let component: Scolaires;
  let fixture: ComponentFixture<Scolaires>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Scolaires],
    }).compileComponents();

    fixture = TestBed.createComponent(Scolaires);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
