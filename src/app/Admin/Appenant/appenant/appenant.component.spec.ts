import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppenantComponent } from './appenant.component';

describe('AppenantComponent', () => {
  let component: AppenantComponent;
  let fixture: ComponentFixture<AppenantComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppenantComponent]
    });
    fixture = TestBed.createComponent(AppenantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
