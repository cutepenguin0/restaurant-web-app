import { Component } from '@angular/core';
import { WaiterService } from '../services/waiter.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Waiter } from '../models/waiter';

@Component({
  selector: 'app-waiter-pocetna',
  templateUrl: './waiter-pocetna.component.html',
  styleUrls: ['./waiter-pocetna.component.css']
})
export class WaiterPocetnaComponent {
  constructor(private waiterService: WaiterService, private router: Router, private http: HttpClient) { }
  ngOnInit(): void {
    let usernameLogin = sessionStorage.getItem('waiter');
    if (usernameLogin != null) {
      this.waiter = JSON.parse(usernameLogin);
    }
    else{
      this.router.navigate([''])
    }
  }

  waiter: Waiter = new Waiter();
  photo: File | null = null;

  logout() {
    sessionStorage.clear();
    this.router.navigate(['']);
  }
}
