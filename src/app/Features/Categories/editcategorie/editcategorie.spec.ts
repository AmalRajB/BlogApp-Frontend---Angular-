import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Editcategorie } from './editcategorie';

describe('Editcategorie', () => {
  let component: Editcategorie;
  let fixture: ComponentFixture<Editcategorie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Editcategorie]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Editcategorie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
