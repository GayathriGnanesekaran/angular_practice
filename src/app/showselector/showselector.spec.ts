import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Showselector } from './showselector';

describe('Showselector', () => {
  let component: Showselector;
  let fixture: ComponentFixture<Showselector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Showselector]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Showselector);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
