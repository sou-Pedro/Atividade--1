import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Massa } from './massa';

describe('Massa', () => {
  let component: Massa;
  let fixture: ComponentFixture<Massa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Massa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Massa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
