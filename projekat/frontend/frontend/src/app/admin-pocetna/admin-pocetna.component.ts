import { Component, OnInit } from '@angular/core';
import { GuestService } from '../services/guest.service';
import { Router } from '@angular/router';
import { Guest } from '../models/guest';
import { RestaurantService } from '../services/restaurant.service';
import { WaiterService } from '../services/waiter.service';
import { Waiter } from '../models/waiter';
import { Restaurant } from '../models/restaurant';

@Component({
  selector: 'app-admin-pocetna',
  templateUrl: './admin-pocetna.component.html',
  styleUrls: ['./admin-pocetna.component.css']
})
export class AdminPocetnaComponent implements OnInit {



  constructor(private guestsService: GuestService, private router: Router, private restaurantService: RestaurantService, private waiterService: WaiterService) { }
  guestsForRegistration: Guest[] = [];
  allGuests: Guest[] = [];
  allWaiters: Waiter[] = [];
  allRestaurants: Restaurant[] = []
  ngOnInit(): void {
    let u = sessionStorage.getItem("admin");
    if (u != null) {
      this.guestsService.getAllGuests().subscribe((guests) => {
        if (guests != null) {
          guests.forEach(g => {
            if (g.account_status == 'pending') this.guestsForRegistration.push(g);
            else if (g.account_status != 'denied') this.allGuests.push(g);
          })

        }
      })
      this.waiterService.getAllWaiters().subscribe((waiters) => {
        if (waiters != null) {
          this.allWaiters = waiters;
        }
      })
      this.restaurantService.getAllRestaurants().subscribe((restaurants) => {
        if (restaurants != null) {
          this.allRestaurants = restaurants;

        }
      })
    }
    else {
      this.router.navigate(['']);
    }

  }


  deleteWaiterAccount(username: string) {
    this.waiterService.disapproveWaiter(username, "deactivated").subscribe((ok) => {
      const index = this.allWaiters.findIndex(w => w.username === username);
      if (index !== -1) {
        this.allWaiters[index].status = "deactivated";
      }
    });
  }
  actionGuest(guest: Guest, action: string) {
    this.guestsService.approvingGuest(guest.username, action).subscribe(
      (ok) => {
        if (action == 'approved' && guest.account_status != 'blocked') {
          guest.account_status = action;
          const index1 = this.guestsForRegistration.findIndex(g => g.username === guest.username);
          if (index1 !== -1) {
            this.guestsForRegistration.splice(index1,1);
          }
          this.allGuests.push(guest);
        }
        else if (action == 'denied') {
          const index1 = this.guestsForRegistration.findIndex(g => g.username === guest.username);
          if (index1 !== -1) {
            this.guestsForRegistration.splice(index1,1);
          }
        }
        else {

          const index = this.allGuests.findIndex(g => g.username === guest.username);
          if (index !== -1) {
            this.allGuests[index].account_status = action;

          }
        }


      }
    );
  }

  logout() {
    sessionStorage.clear();
    this.router.navigate(['']);
  }

  updateInfoGuest(g:Guest){
    sessionStorage.setItem("guest",JSON.stringify(g));
    this.router.navigate(['guest-update-info']);

  }
  updateInfoWaiter(w: Waiter){
    sessionStorage.setItem("waiter",JSON.stringify(w));
    this.router.navigate(['waiter-update-info']);
  }

  addWaiter() {
    this.router.navigate(['add-waiter']);
  }

}
