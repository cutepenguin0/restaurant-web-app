import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateGuestInfoComponent } from './update-guest-info.component';

describe('UpdateGuestInfoComponent', () => {
  let component: UpdateGuestInfoComponent;
  let fixture: ComponentFixture<UpdateGuestInfoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdateGuestInfoComponent]
    });
    fixture = TestBed.createComponent(UpdateGuestInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
