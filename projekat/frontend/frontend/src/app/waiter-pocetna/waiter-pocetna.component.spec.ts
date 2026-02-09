import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaiterPocetnaComponent } from './waiter-pocetna.component';

describe('WaiterPocetnaComponent', () => {
  let component: WaiterPocetnaComponent;
  let fixture: ComponentFixture<WaiterPocetnaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WaiterPocetnaComponent]
    });
    fixture = TestBed.createComponent(WaiterPocetnaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
