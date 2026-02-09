import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationsService } from '../services/reservations.service';
import { Waiter } from '../models/waiter';
import { Reservation } from '../models/reservation';
import { GuestService } from '../services/guest.service';
import { RestaurantService } from '../services/restaurant.service';
import { Restaurant } from '../models/restaurant';

@Component({
  selector: 'app-waiter-reservations',
  templateUrl: './waiter-reservations.component.html',
  styleUrls: ['./waiter-reservations.component.css']
})
export class WaiterReservationsComponent implements OnInit {
  waiter: Waiter = new Waiter();
  pendingReservations: Reservation[] = [];
  allReservationsForWaiter: Reservation[] = [];
  restaurant: Restaurant = new Restaurant();
  ngOnInit(): void {
    let usernameLogin = sessionStorage.getItem('waiter');
    if (usernameLogin != null) {
      this.waiter = JSON.parse(usernameLogin);
    }
    else {
      this.router.navigate([''])
    }

    this.rService.getReservationsForRestaurant(this.waiter.restaurant_id).subscribe((reservations) => {
      if (reservations != null) {
        let date = new Date();
        this.pendingReservations = reservations.filter(r => r.status === "pending" && new Date(r.date_time_start).getTime() >= date.getTime());
        this.pendingReservations.sort((a, b) => {
          const dateA = new Date(a.date_time_start);
          const dateB = new Date(b.date_time_start);
          return dateB.getTime() - dateA.getTime();

        });
      }
    })
    this.rService.getReservationsForWaiter(this.waiter._id).subscribe((reservations) => {
      if (reservations != null) {
        let date = new Date();
        date.setHours(0, 0, 0, 0);
        this.allReservationsForWaiter = reservations.filter(r => r.status === "confirmed" && new Date(r.date_time_start) >= date);
        this.allReservationsForWaiter.sort((a, b) => {
          const dateA = new Date(a.date_time_start);
          const dateB = new Date(b.date_time_start);
          return dateA.getTime() - dateB.getTime();

        });
      }
    })
    this.restaurantService.getRestaurantById(this.waiter.restaurant_id).subscribe((restaurant) => {
      this.restaurant = restaurant;
    })

  }

  constructor(private router: Router, private restaurantService: RestaurantService, private rService: ReservationsService, private guestService: GuestService) { }

  acceptReservation(pr: Reservation) {
    sessionStorage.setItem("rezervacija", JSON.stringify(pr));
    this.router.navigate(['canvas-restaurant']);
    // this.rService.acceptReservationWaiter(pr._id, this.waiter._id).subscribe(
    //   (ok) => {
    //     const index = this.pendingReservations.findIndex(p => p._id === pr._id);
    //     if (index !== -1) {
    //       this.pendingReservations.splice(index, 1);
    //       this.allReservationsForWaiter.push(pr);
    //     }
    //   }
    // )

  }
  showCommentInput(pr: Reservation) {
    pr.showComment = true;

  }
  reasonForCancellation: string = "";
  rejectReservation(pr: Reservation) {
    this.rService.cancelReservationWaiter(pr._id, this.reasonForCancellation).subscribe(
      (ok) => {
        const index = this.pendingReservations.findIndex(p => p._id === pr._id);
        if (index !== -1) {
          this.pendingReservations.splice(index, 1);
        }
      })
    pr.showComment = false;
  }

  did30MinutesPassed(reservTime: Date): boolean {
    const currentTime = new Date();
    const reservationTimeAfter30Minutes = new Date(reservTime);
    reservationTimeAfter30Minutes.setMinutes(reservationTimeAfter30Minutes.getMinutes() + 30);
    if (new Date(currentTime).getTime() >= new Date(reservationTimeAfter30Minutes).getTime()) {
      return true;
    }
    else {
      return false;
    }
  }

  didReservationEnd(reservTime: Date): boolean {
    const currentTime = new Date();
    const endingReservationTime = new Date(reservTime);
    if (new Date(currentTime).getTime() >= new Date(endingReservationTime).getTime()) {
      return true;
    }
    else {
      return false;
    }
  }
  guestHasArrived: boolean = false;
  confirmGuestArrival(pr: Reservation, status: boolean) {

    this.rService.confirmGuestArrival(pr._id, status).subscribe(
      (response) => {
        pr.guest_has_arrived = status;
        pr.guestHasArrivedButton = status;
        if (!status) {
          const index = this.allReservationsForWaiter.findIndex(p => p._id === pr._id);
          this.allReservationsForWaiter.splice(index, 1);
          if (pr.guest_id) {
            this.guestService.updateNumberOfNotShowingForGuest(pr.guest_id._id).subscribe((ok) => {
              alert('Gost je prijavljen da se nije pojavio!');
            });
          }
        }
      }
    );

  }

  extendReservation(pr: Reservation) {
    const newEndingTime = new Date(pr.date_time_end);
    newEndingTime.setHours(newEndingTime.getHours() + 1);

    const dayOfWeek = newEndingTime.getDay();
    let hours: string;

    if (dayOfWeek === 0) {
      hours = this.restaurant.working_hours[6];
    } else {
      hours = this.restaurant.working_hours[dayOfWeek];
    }

    const [openTime, closeTime] = hours.split('-');
    const [closeHour, closeMinute] = closeTime.split(':');
    const currentDate = new Date();
    const closeDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), parseInt(closeHour, 10), parseInt(closeMinute, 10));
    if (newEndingTime > closeDate) {
      alert("Ne mozete produziti rezervaciju jer restoran tada ne radi.");
      return;
    }
    this.rService.extendReservation(pr._id, newEndingTime).subscribe(
      (ok) => {
        const index = this.allReservationsForWaiter.findIndex(res => res._id === pr._id);
        if (index !== -1) {
          this.allReservationsForWaiter[index].date_time_end = newEndingTime;
          pr.isExtended = true;
        }
      })
  }


  logout() {
    sessionStorage.clear();
    this.router.navigate(['']);
  }
}
