import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Guest } from '../models/guest';
import { Reservation } from '../models/reservation';
import { ReservationsService } from '../services/reservations.service';

@Component({
  selector: 'app-guest-reservations',
  templateUrl: './guest-reservations.component.html',
  styleUrls: ['./guest-reservations.component.css']
})
export class GuestReservationsComponent implements OnInit {

  guest: Guest = new Guest;
  expiredReservations: Reservation[] = [];
  activeReservations: Reservation[] = [];


  constructor(private router: Router, private reservationService: ReservationsService) { }


  ngOnInit(): void {
    let usernameLogin = sessionStorage.getItem('guest');
    if (usernameLogin != null) {
      this.guest = JSON.parse(usernameLogin);
      this.reservationService.getReservationsByUser(this.guest._id).subscribe((data) => {
        data.forEach(r => {
          if (r.status === 'confirmed') {
            if (new Date(r.date_time_start) > new Date()) {
              this.activeReservations.push(r);
            } else {
              this.expiredReservations.push(r);
            }
          }
          else if(r.status === 'cancelled'){
            this.expiredReservations.push(r);
          }
        });
        this.expiredReservations.sort((a, b) => {
          return new Date(b.date_time_start).getTime() - new Date(a.date_time_start).getTime();
        });
      });
    } else {
      this.router.navigate(['']);
    }
  }
  submitComment(r: Reservation) {
    sessionStorage.setItem("reservation", JSON.stringify(r));
    this.router.navigate(['feedback-form']);
  }

  cancelReservation(r: Reservation) {
    this.reservationService.cancelReservation(r).subscribe((message) => {
      if (message == "success") {
        r.status ="cancelled";
        this.activeReservations = this.activeReservations.filter(res => res._id !== r._id);
        this.expiredReservations.push(r);
      }
    })
  }
  isWithin45Minutes(reservationDate: Date,): boolean {
    let currentDate = new Date()
    const timeDifference = new Date(reservationDate).getTime() - currentDate.getTime();
    const minutesDifference = timeDifference / (1000 * 60);
    return minutesDifference >= 45;
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['']);
  }
}
