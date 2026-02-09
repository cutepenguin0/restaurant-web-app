import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestPocetnaComponent } from './guest-pocetna.component';

describe('GuestPocetnaComponent', () => {
  let component: GuestPocetnaComponent;
  let fixture: ComponentFixture<GuestPocetnaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GuestPocetnaComponent]
    });
    fixture = TestBed.createComponent(GuestPocetnaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
