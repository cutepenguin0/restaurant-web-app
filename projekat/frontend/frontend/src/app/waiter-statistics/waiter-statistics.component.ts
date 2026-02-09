import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-waiter-statistics',
  templateUrl: './waiter-statistics.component.html',
  styleUrls: ['./waiter-statistics.component.css']
})
export class WaiterStatisticsComponent {
  constructor(private router:Router){}
  logout(){

    sessionStorage.clear();
    this.router.navigate(['']);
  }
}
