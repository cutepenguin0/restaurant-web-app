import { MenuItem } from "./menuItem";
import { Table } from "./table";
import { Waiter } from "./waiter";

export class Restaurant{
  _id: string ="";
  name: string ="";
  address: string="";
  restaurant_description: string ="";
  phone: string="";
  working_hours: Array<string> = new Array<string>();
  waiters_username: Array<Waiter> = new Array<Waiter>();
  type: string ="";
  menu: Array<MenuItem> = new Array<MenuItem>();
  average_grade : number = 0;
  tables: Array<Table> = new Array<Table>();
  starArray: string[]=[]
}
