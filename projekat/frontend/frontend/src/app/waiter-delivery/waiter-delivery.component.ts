import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Waiter } from '../models/waiter';
import { WaiterService } from '../services/waiter.service';
import { OrderService } from '../services/order.service';
import { Orders } from '../models/orders';

@Component({
  selector: 'app-waiter-delivery',
  templateUrl: './waiter-delivery.component.html',
  styleUrls: ['./waiter-delivery.component.css']
})
export class WaiterDeliveryComponent {

  allOrders: Orders[] = [];
  waiter: Waiter = new Waiter();
  deliveryTime: string = "";


  constructor(private waiterService: WaiterService, private router: Router, private orderService: OrderService) { }
  ngOnInit(): void {
    let w = sessionStorage.getItem('waiter');
    if (w != null) {
      this.waiter = JSON.parse(w);

      this.orderService.getAllOrders(this.waiter.restaurant_id).subscribe((orders) => {
        if (orders != null) {
          this.allOrders = orders;
        }
      })
    } else {
      this.router.navigate([''])
    }
  }


  cancelOrder(o: string) {

    this.orderService.cancelOrder(o).subscribe(() => {
      this.ngOnInit()
    })
  }


  approveOrder(o: Orders, dt: string) {
    if (dt === "20-30 min") {
      const new1 = new Date(new Date(o.date_time).getTime() + 20 * 60000);
      const new2 = new Date(new Date(o.date_time).getTime() + 30 * 60000);
      this.deliveryTime = `${this.formatTime(new1)} - ${this.formatTime(new2)}`;
    } else if (dt === "30-40 min") {
      const new1 = new Date(new Date(o.date_time).getTime() + 30 * 60000);
      const new2 = new Date(new Date(o.date_time).getTime() + 40 * 60000);
      this.deliveryTime = `${this.formatTime(new1)} - ${this.formatTime(new2)}`;
    } else if (dt === "50-60 min") {
      const new1 = new Date(new Date(o.date_time).getTime() + 50 * 60000);
      const new2 = new Date(new Date(o.date_time).getTime() + 60 * 60000);
      this.deliveryTime = `${this.formatTime(new1)} - ${this.formatTime(new2)}`;
    }

    this.orderService.approveOrder(o._id, this.deliveryTime).subscribe(() => {
      this.ngOnInit();
    });


  }

  formatTime(date: Date): string {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const formattedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
    return `${hours}:${formattedMinutes}`;
  }


  potvrdi(order: Orders) {
    order.showDeliveryTime = true;
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['']);
  }
}
