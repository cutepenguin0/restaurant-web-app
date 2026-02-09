import { Component, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { Waiter } from '../models/waiter';
import { ReservationsService } from '../services/reservations.service';

@Component({
  selector: 'app-histogram-chart',
  templateUrl: './histogram-chart.component.html',
  styleUrls: ['./histogram-chart.component.css']
})
export class HistogramChartComponent implements OnInit {


  public barChartLegend = true;
  user: Waiter = new Waiter();
  reservationsPerDay: number[] = [0, 0, 0, 0, 0, 0, 0];
  numberOfDays: number[] = [0, 0, 0, 0, 0, 0, 0];
  avgResult: number[]=[0,0,0,0,0,0,0];
  public barChartPlugins = [];
  public barChartData!: ChartConfiguration<'bar'>['data'];


  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    scales: {
      x: {
        type: 'category',
        offset: false,
        grid: {
          offset: false
        },
        ticks: {
          sampleSize: 1
        },
        title: {
          display: true,
          text: 'Dani u nedelji'
        }
      },
      y: {
        title: {
          display: false,
          text: 'Prosecan broj rezervacija'
        }
      }
    }
  };



  constructor(private reservationService: ReservationsService) { }

  ngOnInit() {
    const storedUser = sessionStorage.getItem('waiter');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
      this.reservationService.getReservationsForRestaurant(this.user.restaurant_id).subscribe(data => {
        const currentDate = new Date();
        const pastDate = new Date();
        pastDate.setMonth(currentDate.getMonth() - 24);

        data.forEach(r => {
          const reservationDate = new Date(r.date_time_start);
          if (r.status !== "pending" && reservationDate >= pastDate && reservationDate <= currentDate) {
            const dayOfWeek = reservationDate.getDay();
            this.reservationsPerDay[dayOfWeek] += 1;
          }
        });
        while(pastDate<=currentDate){
          const day = pastDate.getDay();
          this.numberOfDays[day]++;
         pastDate.setDate(pastDate.getDate()+1);
        }

        this.calculateAverages();
        this.initializeChartData();
      });
    }
  }

  private calculateAverages() {
    for (let index = 0; index < 7; index++) {
     this.avgResult[index]=this.reservationsPerDay[index]/this.numberOfDays[index];

    }
    const reorderedResult = [...this.avgResult.slice(1), this.avgResult[0]];
    this.avgResult = reorderedResult;
  }

  private initializeChartData() {
    this.barChartData = {
      labels: ['PON', 'UTO', 'SRE', 'CET', 'PET', 'SUB', 'NED'],
      datasets: [
        { data: this.avgResult, label: 'Prosecan broj rezervacija po danima', barPercentage: 1, borderWidth: 1, categoryPercentage: 1 }
      ]
    };
  }
}
