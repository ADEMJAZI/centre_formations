import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayementuserComponent } from './payementuser.component';

describe('PayementuserComponent', () => {
  let component: PayementuserComponent;
  let fixture: ComponentFixture<PayementuserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PayementuserComponent]
    });
    fixture = TestBed.createComponent(PayementuserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
