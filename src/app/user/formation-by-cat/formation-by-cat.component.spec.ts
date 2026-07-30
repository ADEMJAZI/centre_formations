import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormationByCatComponent } from './formation-by-cat.component';

describe('FormationByCatComponent', () => {
  let component: FormationByCatComponent;
  let fixture: ComponentFixture<FormationByCatComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FormationByCatComponent]
    });
    fixture = TestBed.createComponent(FormationByCatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
