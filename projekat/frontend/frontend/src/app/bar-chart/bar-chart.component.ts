import { Component, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { ReservationsService } from '../services/reservations.service';
import { Waiter } from '../models/waiter';
import { Reservation } from '../models/reservation';

@Component({
  selector: 'app-bar-chart',
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.css']
})
export class BarChartComponent implements OnInit {
  public barChartLegend = true;
  public barChartPlugins = [];
  user: Waiter = new Waiter();
  guestsPerDay: number[] = [0, 0, 0, 0, 0, 0, 0];

  public barChartData!: ChartConfiguration<'bar'>['data'];


  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: false,
  };



  constructor(private reservationService: ReservationsService) { }

  ngOnInit(): void {
    let w = sessionStorage.getItem('waiter');
    if (w != null) {
      this.user = JSON.parse(w);
    }

    this.reservationService.getReservationsForWaiter(this.user._id).subscribe(data => {
      data.forEach(r => {
        if (r.status == 'confirmed' || r.status =="expired") {
          if (new Date(r.date_time_start).getDay() == 0) { //NEDELJA
            this.guestsPerDay[6] += r.number_of_people;
          }
          else if (new Date(r.date_time_start).getDay() == 1) {
            this.guestsPerDay[0] += r.number_of_people;
          }
          else if (new Date(r.date_time_start).getDay() == 2) {
            this.guestsPerDay[1] += r.number_of_people;
          }
          else if (new Date(r.date_time_start).getDay() == 3) {
            this.guestsPerDay[2] += r.number_of_people;
          }
          else if (new Date(r.date_time_start).getDay() == 4) {
            this.guestsPerDay[3] += r.number_of_people;
          }
          else if (new Date(r.date_time_start).getDay() == 5) {
            this.guestsPerDay[4] += r.number_of_people;
          }
          else if (new Date(r.date_time_start).getDay() == 6) {
            this.guestsPerDay[5] += r.number_of_people;
          }
        }
      });
      this.initializeChartData();
    });
  }

  private initializeChartData(): void {
    this.barChartData = {
      labels: ['Ponedeljak', 'Utorak', 'Sreda', 'Cetvrtak', 'Petak', 'Subota', 'Nedelja'],
      datasets: [
        { data: this.guestsPerDay, label: 'Broj gostiju po danima' },
      ]
    };
  }

}
