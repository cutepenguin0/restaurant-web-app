import { Component, OnInit } from '@angular/core';
import { RestaurantService } from '../services/restaurant.service';
import { ReservationsService } from '../services/reservations.service';
import { GuestService } from '../services/guest.service';
import { WaiterService } from '../services/waiter.service';
import { Restaurant } from '../models/restaurant';
import { Title } from '@angular/platform-browser';


@Component({
  selector: 'app-pocetna',
  templateUrl: './pocetna.component.html',
  styleUrls: ['./pocetna.component.css']
})
export class PocetnaComponent implements OnInit {
  constructor(private RestaurantService: RestaurantService, private reservationService: ReservationsService, private GuestService: GuestService, private WaiterService: WaiterService, private titleService: Title) { }


  numberOfGuests: number = 0;
  allRestaurants: Restaurant[] = [];
  filterRestaurants: Restaurant[] = [];
  numberOfRestaurants: number = 0;
  numberSevenDaysReservations: number = 0;
  numberOneMonthReservations: number = 0;
  numberOneDayReservations: number = 0;
  searchParam1: string = "";
  searchParam2: string = "";
  searchParam3: string = "";
  orderHeader: string = "";
  isDescOrder: boolean = false;


  ngOnInit(): void {

    this.GuestService.getAllGuests().subscribe((data) => {
      if (data != null) {
        data.forEach(g => {
          if (g.account_status != "pending" && g.account_status != "blocked" && g.account_status != "denied") {
            this.numberOfGuests++;
          }
        })
      }
    })

    this.RestaurantService.getAllRestaurants().subscribe((data) => {
      if (data != null) {
        this.allRestaurants = data;
        this.filterRestaurants = data;
        this.numberOfRestaurants = data.length;
      }
    })

    this.reservationService.getReservationsNumber(2).subscribe((count: number) => {
      this.numberOneDayReservations = count;
    });
    this.reservationService.getReservationsNumber(7).subscribe((count: number) => {
      this.numberSevenDaysReservations = count;
    });

    this.reservationService.getReservationsNumber(30).subscribe((count: number) => {
      this.numberOneMonthReservations = count;
    });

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
}



