import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableReservationFormComponent } from './table-reservation-form.component';

describe('TableReservationFormComponent', () => {
  let component: TableReservationFormComponent;
  let fixture: ComponentFixture<TableReservationFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableReservationFormComponent]
    });
    fixture = TestBed.createComponent(TableReservationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
