import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaiterUpdateInfoComponent } from './waiter-update-info.component';

describe('WaiterUpdateInfoComponent', () => {
  let component: WaiterUpdateInfoComponent;
  let fixture: ComponentFixture<WaiterUpdateInfoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WaiterUpdateInfoComponent]
    });
    fixture = TestBed.createComponent(WaiterUpdateInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
