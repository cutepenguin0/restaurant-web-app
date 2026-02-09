import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../services/order.service';
import { Guest } from '../models/guest';
import { Orders } from '../models/orders';

@Component({
  selector: 'app-guest-delivery',
  templateUrl: './guest-delivery.component.html',
  styleUrls: ['./guest-delivery.component.css']
})
export class GuestDeliveryComponent implements OnInit {

  finishedOrders: Orders[] = [];
  pendingOrders: Orders[] = [];
  approvedOrders: Orders[] = [];
  guest: Guest = new Guest();

  constructor(private router: Router, private OrderService: OrderService) { }

  ngOnInit(): void {
    const currentDate = new Date();
    const d = sessionStorage.getItem("guest");

    if (d) {
      this.guest = JSON.parse(d);

      this.OrderService.getGuestOrders(this.guest._id).subscribe((orders) => {
        if (orders) {
          orders.forEach((order: Orders) => {
            const deliveryTime = order.delivery_time.split(" - ")[1];
            const [hours, minutes] = deliveryTime.split(":").map(Number);
            const deliveryDate = new Date(order.date_time);
            deliveryDate.setHours(hours, minutes, 0, 0);

            if (order.order_status === "approved") {
              if (currentDate > deliveryDate) {
                this.finishedOrders.push(order);
              } else {
                this.approvedOrders.push(order);
              }
            }
          });

          this.finishedOrders.sort((a, b) => {
            const dateA = new Date(a.date_time);
            const dateB = new Date(b.date_time);
            return dateB.getTime() - dateA.getTime();
          });
        }
      });
    } else {
      this.router.navigate(['']);
    }
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['']);
  }
}
