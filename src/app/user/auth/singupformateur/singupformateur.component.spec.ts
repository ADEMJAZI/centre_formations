import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingupformateurComponent } from './singupformateur.component';

describe('SingupformateurComponent', () => {
  let component: SingupformateurComponent;
  let fixture: ComponentFixture<SingupformateurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SingupformateurComponent]
    });
    fixture = TestBed.createComponent(SingupformateurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
