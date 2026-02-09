import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { Reservation } from '../models/reservation';
import { ReservationsService } from '../services/reservations.service';
import { Waiter } from '../models/waiter';

@Component({
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.css']
})
export class PieChartComponent implements OnInit {
  public pieChartLegend = true;
  public pieChartPlugins = [];
  public pieChartOptions: ChartOptions<'pie'> = {
    responsive: false,
  };
  public pieChartData!: ChartConfiguration<'pie'>['data'];
  public pieChartLabels: string[] = [];
  public pieChartDatasets!: [{ data: number[]; label:string  }];

  numberOfGuestsPerWaiter: number[] = [];
  allWaitersInRestaurants: string[] = [];
  constructor(private reservationService: ReservationsService) {}

  user: Waiter = new Waiter();

  ngOnInit(): void {
    let w = sessionStorage.getItem('waiter');
    if (w != null) {
      this.user = JSON.parse(w);
    }
    this.reservationService.getReservationsForRestaurant(this.user.restaurant_id).subscribe(data => {
      data.forEach(r => {
        if (r.status == 'confirmed' || r.status =="expired") {
          const waiterName = r.waiter_id?.name + ' ' + r.waiter_id?.surname;
          let i = this.allWaitersInRestaurants.indexOf(waiterName);
          if (i === -1) {
            this.allWaitersInRestaurants.push(waiterName);
            this.numberOfGuestsPerWaiter.push(r.number_of_people);
          } else {
            this.numberOfGuestsPerWaiter[i] += r.number_of_people;
          }
        }
      });
      this.initializeChartData();
    });
  }

  private initializeChartData(): void {
    this.pieChartLabels = this.allWaitersInRestaurants;
    this.pieChartDatasets = [{
      data: this.numberOfGuestsPerWaiter,
      label: 'Broj gostiju'
    }];
    this.pieChartData = {
      labels: this.pieChartLabels,
      datasets: this.pieChartDatasets
    };
  }
}
