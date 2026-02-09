import { Guest } from "./guest";
import { Restaurant } from "./restaurant";
import { Waiter } from "./waiter";

export class Reservation {
  _id: string = "";
  waiter_id?: Waiter = new Waiter();
  restaurant_id?: Restaurant = new Restaurant();
  guest_id? : Guest = new Guest();
  table_num: number=0;
  date_time_start: Date = new Date();
  date_time_end: Date = new Date();
  additional_description: string = "";
  number_of_people: number = 0;
  status: string = "";
  optional_denial_comment: string = "";
  guest_has_arrived: boolean = false;
  optional_comment: string ="";
  optional_grade:  number = 0;
  showComment: boolean = false;
  isExtended: boolean = false;
  guestHasArrivedButton: boolean = false;
}
