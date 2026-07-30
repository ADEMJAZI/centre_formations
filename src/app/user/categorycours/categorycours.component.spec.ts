import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorycoursComponent } from './categorycours.component';

describe('CategorycoursComponent', () => {
  let component: CategorycoursComponent;
  let fixture: ComponentFixture<CategorycoursComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CategorycoursComponent]
    });
    fixture = TestBed.createComponent(CategorycoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
