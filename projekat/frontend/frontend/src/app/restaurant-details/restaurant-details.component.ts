import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Restaurant } from '../models/restaurant';
import { RestaurantService } from '../services/restaurant.service';
import { ReservationsService } from '../services/reservations.service';
import { Guest } from '../models/guest';
import { OrderItem } from '../models/orderItem';
import { MenuItem } from '../models/menuItem';
import { OrderService } from '../services/order.service';
import { Reservation } from '../models/reservation';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-restaurant-details',
  templateUrl: './restaurant-details.component.html',
  styleUrls: ['./restaurant-details.component.css']
})
export class RestaurantDetailsComponent implements OnInit {

  today: Date = new Date();
  dateForm: string = this.getCurrentDate();
  timeForm: string = this.getCurrentDate();
  SubmitDateTime: Date = new Date();
  requests: string = "";
  numberOfPeople: number = 0;
  guest: Guest = new Guest();
  reservationsForRestaurant: Reservation[] = []
  restaurant: Restaurant = new Restaurant()
  order: Array<OrderItem> = new Array<OrderItem>();
  totalPrice: number = this.order.reduce((total, item) => total + item.price * item.quantity, 0);


  constructor(private router: Router, private reservationService: ReservationsService, private orderService: OrderService) { }

  ngOnInit(): void {
    const u = sessionStorage.getItem("restaurant");
    if (u) {
      this.restaurant = JSON.parse(u);
    }
    const g = sessionStorage.getItem("guest");
    if (g) {
      this.guest = JSON.parse(g);
      this.reservationService.getReservationsForRestaurant(this.restaurant._id).subscribe(reservations => {
        if (reservations != null) {
          this.reservationsForRestaurant = reservations.filter(reservation => reservation.optional_comment != "" && reservation.optional_grade !=0);
        }
      })
    }
    else {
      this.router.navigate([''])
    }
  }
  message: string ="";
  checkIfRestaurantIsWorking(): boolean {
    const [hours, minutes] = this.timeForm.split(':').map(Number);
    const selectedTime = new Date(this.dateForm);
    selectedTime.setHours(hours);
    selectedTime.setMinutes(minutes);
    let workingHours: string;
    const dayOfWeek = selectedTime.getDay();
    if(dayOfWeek ==0) {
    workingHours = this.restaurant.working_hours[6];
    }
    else{
      workingHours = this.restaurant.working_hours[dayOfWeek];
    }

    if (workingHours=="") {
      this.message="Restoran je zatvoren ovaj dan"
    }

    const [start, end] = workingHours.split('-');
    const [hoursB, minutesB] = start.split(':').map(Number);
    const [hoursE, minutesE] = end.split(':').map(Number);

    const startTime = new Date(selectedTime);
    startTime.setHours(hoursB);
    startTime.setMinutes(minutesB);

    const endTime = new Date(selectedTime);
    endTime.setHours(hoursE);
    endTime.setMinutes(minutesE);

    if (endTime < startTime) {
      if (selectedTime >= startTime || selectedTime <= endTime) {
        return true;
      }
    } else {
      if (selectedTime >= startTime && selectedTime <= endTime) {
        return true;
      }
    }
    this.message="Restoran ne radi."
    return false;
  }



  putInBasketFood(meal: MenuItem) {
    if (meal.quantity > 0) {
      let existingIndex = this.order.findIndex(item => item.food_name === meal.food_name);
      if (existingIndex !== -1) {
        this.totalPrice -= this.order[existingIndex].price * this.order[existingIndex].quantity;
        this.order[existingIndex].quantity = meal.quantity;
        this.totalPrice += meal.price * meal.quantity;
      } else {
        let o: OrderItem = { ...meal };
        this.order.push(o);
        this.totalPrice += meal.price * meal.quantity;
      }
    } else {
      alert("Izaberite količinu.");
    }
  }
  tableIsAvailable: boolean = true;
  table_number: number = 0;

  async checkIfTableIsAvailable(combinedDate: Date, combinedDateEnd: Date): Promise<boolean> {
    let tables = this.restaurant.tables.filter(table => table.capacity >= this.numberOfPeople);
    tables = tables.sort((a, b) => a.capacity - b.capacity);

    for (const t of tables) {
        const result = await firstValueFrom(this.reservationService.checkIfTableIsAvailable(this.restaurant._id, t.table_number, combinedDate, combinedDateEnd));
        console.log(result)
        if (result == null) {
            this.table_number = t.table_number;
            return true;
        }
    }
    return false;
}

reservation: Reservation = new Reservation();

async reserveTable() {
    if (!this.numberOfPeople || !this.dateForm || !this.timeForm || this.numberOfPeople == 0) {
        alert('Morate popuniti polja.');
        return;
    }
    if (!this.checkIfRestaurantIsWorking()) {
        alert(this.message);
        return;
    }
    const [year, month, day] = this.dateForm.split('-').map(Number);
    const [hours, minutes] = this.timeForm.split(':').map(Number);
    const dateTimeStart = new Date(year, month - 1, day, hours , minutes);
    const dateTimeEnd = new Date(dateTimeStart.getTime() + 3 * 60 * 60 * 1000);

    const isAvailable = await this.checkIfTableIsAvailable(dateTimeStart, dateTimeEnd);

    if (!isAvailable) {
        alert("Sto je zauzet.");
        return;
    }

    this.reservation.additional_description= this.requests;
    this.reservation.date_time_end = dateTimeEnd;
    this.reservation.date_time_start = dateTimeStart;
    this.reservation.guest_id = this.guest;
    this.reservation.number_of_people= this.numberOfPeople;
    this.reservation.optional_comment = "";
    this.reservation.optional_denial_comment = "";
    this.reservation.status = "pending";
    this.reservation.restaurant_id = this.restaurant;
    this.reservation.table_num = this.table_number;


    this.reservationService.addReservation(this.reservation).subscribe(r=>{
      if(r!=null){
        alert("Rezervacija je napravljena.");
        this.router.navigate(['guest-restaurants']);
      }
    })
  }
  getCurrentDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const day = ('0' + today.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  getCurrentTime(): string {
    const now = new Date();
    const hours = ('0' + now.getHours()).slice(-2);
    const minutes = ('0' + now.getMinutes()).slice(-2);
    return `${hours}:${minutes}`;
  }
  wantDel: boolean = false;
  wantDeliveryFromRestaurant() {
    this.wantDel = !this.wantDel;
  }
  backToAllRestaurants() {
    sessionStorage.removeItem("restaurant");
    this.router.navigate(['/guest-restaurants']);
  }
  wantToReserve: boolean = false;
  wantToReserveTable() {
    this.wantToReserve = !this.wantToReserve;
  }

  updateItem() {
    this.totalPrice = this.order.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  deleteItem(index: number) {
    let removedItem = this.order.splice(index, 1)[0];
    this.totalPrice -= removedItem.price * removedItem.quantity;
  }

  orderFood() {
    const date = new Date();
    const orderStatus = "pending";

    this.orderService.orderFood(this.restaurant._id, this.guest._id, date, orderStatus, this.totalPrice, this.order).subscribe(() => {
      alert("Hrana je narucena.");
      this.router.navigate(['guest-pocetna']);

    })
  }

}
