import { Guest } from "./guest";
import { OrderItem } from "./orderItem";
import { Restaurant } from "./restaurant";

export class Orders{
  _id: string = "";
  date_time: Date = new Date();
  restaurant_id: Restaurant = new Restaurant();
  guest_id: Guest = new Guest();
  order_status: string ="";
  total_price: number =0;
  basket: OrderItem[]= []
  delivery_time: string ="";
  showDeliveryTime: boolean = false;
}
