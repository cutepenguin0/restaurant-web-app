import { Component, OnInit } from '@angular/core';
import { RestaurantService } from '../services/restaurant.service';
import { Restaurant } from '../models/restaurant';
import { Router } from '@angular/router';
import { ReservationsService } from '../services/reservations.service';

@Component({
  selector: 'app-guest-restaurants',
  templateUrl: './guest-restaurants.component.html',
  styleUrls: ['./guest-restaurants.component.css']
})
export class GuestRestaurantsComponent implements OnInit {

  allRestaurants: Restaurant[] = [];
  filterRestaurants: Restaurant[] = [];
  searchParam1: string = "";
  searchParam2: string = "";
  searchParam3: string = "";
  orderHeader: string = "";
  isDescOrder: boolean = false;
starArray: string[] =[];

  constructor(private RestaurantService: RestaurantService, private router:Router, private reservationService: ReservationsService) { }


  ngOnInit(): void {
    let usernameLogin = sessionStorage.getItem('guest');
    if (usernameLogin != null) {

    this.RestaurantService.getAllRestaurants().subscribe((data) => {
      if (data != null) {
        this.allRestaurants = data;
        this.filterRestaurants = data;
        this.filterRestaurants.forEach((restaurant, index) => {
          this.reservationService.getReservationsForRestaurant(restaurant._id).subscribe(reservations => {
            if (reservations != null) {
              reservations = reservations.filter(reservation => reservation.optional_grade != 0);

              if (reservations.length > 0) {
                let ocene = 0;
                reservations.forEach(reservation => {
                  ocene += reservation.optional_grade;
                });
               restaurant.average_grade = (ocene / reservations.length);
               restaurant.starArray=this.getStarsArray(restaurant.average_grade);
              }
            }
          });
        });
      }
    });
  }
  else {
    this.router.navigate(['']);
  }
  }

  search() {
    console.log('Search Params:', this.searchParam1, this.searchParam2, this.searchParam3);
    this.filterRestaurants = this.allRestaurants;
    if (this.searchParam1) {
      this.filterRestaurants = this.filterRestaurants.filter((restaurant) => {
        return restaurant.name.toLowerCase().includes(this.searchParam1.toLowerCase());
      });
    }
    if (this.searchParam2) {
      this.filterRestaurants = this.filterRestaurants.filter((restaurant) => {
        return restaurant.address.toLowerCase().includes(this.searchParam2.toLowerCase());
      });
    }
    if (this.searchParam3) {
      this.filterRestaurants = this.filterRestaurants.filter((restaurant) => {
        return restaurant.type.toLowerCase().includes(this.searchParam3.toLowerCase());
      });
    }


  }
  getStarsArray(value: number): string[] {
    const integerPart = Math.floor(value);
    const decimalPart = value - integerPart;

    const starsArray: string[] = [];
    for (let i = 0; i < integerPart; i++) {
      starsArray.push('fa fa-star');
    }
    if (decimalPart > 0) {
      starsArray.push('fa-regular fa-star-half-stroke');
    }
    const remainingStars = 5 - starsArray.length;
    for (let i = 0; i < remainingStars; i++) {
      starsArray.push('fa-regular fa-star');
    }
    return starsArray;
  }

  sort(headerName: string) {
    if (this.orderHeader === headerName) {
      this.isDescOrder = !this.isDescOrder;
    }
    else {
      this.isDescOrder = false;
    }
    this.orderHeader = headerName;
    this.sortData(headerName, this.isDescOrder);
  }
  sortData(property: string, isDescending: boolean) {
    this.filterRestaurants = this.allRestaurants;
    if (property == "name") {
      this.filterRestaurants = this.allRestaurants.sort((a, b) => {
        const aValue = a.name || '';
        const bValue = b.name || '';
        return isDescending ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      });
    } else if (property === "address") {
      this.filterRestaurants = this.allRestaurants.sort((a, b) => {
        const aValue = a.address || '';
        const bValue = b.address || '';
        return isDescending ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      });
    } else if (property === "type") {
      this.filterRestaurants = this.allRestaurants.sort((a, b) => {
        const aValue = a.type || '';
        const bValue = b.type || '';
        return isDescending ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      });
    }
  }
  logout(){
    sessionStorage.clear();
     this.router.navigate(['']);
   }
   displayRestaurant(restaurant:Restaurant){
    sessionStorage.setItem("restaurant",JSON.stringify(restaurant));
   }
}
