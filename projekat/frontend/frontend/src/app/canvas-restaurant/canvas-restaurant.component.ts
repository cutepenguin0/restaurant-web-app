import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { LayoutRestaurantService } from '../services/layout-restaurant.service';
import { Reservation } from '../models/reservation';
import { Waiter } from '../models/waiter';
import { Layout } from '../models/layout';
import { RestaurantService } from '../services/restaurant.service';
import { ReservationsService } from '../services/reservations.service';
import { Restaurant } from '../models/restaurant';
import { Table } from '../models/table';
import { Router } from '@angular/router';

@Component({
  selector: 'app-canvas-restaurant',
  templateUrl: './canvas-restaurant.component.html',
  styleUrls: ['./canvas-restaurant.component.css']
})
export class CanvasRestaurantComponent implements AfterViewInit, OnInit {
  constructor(private layoutService: LayoutRestaurantService, private restaurantService: RestaurantService,private reservationService: ReservationsService , private router:Router){}

  selectedTable: Table = new Table();
  reservation: Reservation = new Reservation();
  waiter: Waiter = new Waiter();
  layoutJSON: Layout = new Layout();
  restaurant: Restaurant = new Restaurant();
  occupiedTablesNum: number[] = [];
  freeTablesNum: Table[] = [];
  previousTable: Table = new Table();
  message: string = "";

  @ViewChild('myCanvas', { static: true }) myCanvas!: ElementRef<HTMLCanvasElement>;
  context!: CanvasRenderingContext2D;

  ngOnInit(): void {
    let u = sessionStorage.getItem("waiter");
    let r = sessionStorage.getItem('rezervacija');
    if (r != null) {
      this.reservation = JSON.parse(r);
    }
    if (u != null) {
      this.waiter = JSON.parse(u);
      this.restaurantService.getRestaurantById(this.waiter.restaurant_id).subscribe((r) => {
        this.restaurant = r;
        this.reservationService
          .getTablesForSpecificTime(this.restaurant._id, this.reservation.date_time_start, this.reservation.date_time_end)
          .subscribe((tables) => {
            this.occupiedTablesNum = tables;
            this.freeTablesNum = this.restaurant.tables.filter((t) => !this.occupiedTablesNum.includes(t.table_number));
            console.log(this.occupiedTablesNum);
            console.log(this.freeTablesNum);

            this.layoutService.getLayoutOfRestaurant(this.waiter.restaurant_id).subscribe((layout) => {
              if (layout != null) {
                this.layoutJSON = layout;
                if (this.context) {
                  this.resizeCanvas();
                  this.drawLayout(this.context);
                }
              }
            });
          });
      });
    }
  }

  ngAfterViewInit(): void {
    const canvas: HTMLCanvasElement = this.myCanvas.nativeElement;
    this.context = canvas.getContext('2d') as CanvasRenderingContext2D;
  }

  onCanvasClick(event: MouseEvent) {
    const canvas: HTMLCanvasElement = this.myCanvas.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const clickedTable = this.layoutJSON.tables.find(table => {
      const dx = x - table.x;
      const dy = y - table.y;
      return (dx * dx) / (table.radiusX * table.radiusX) + (dy * dy) / (table.radiusY * table.radiusY) <= 1;
    });

    if (clickedTable) {
      const tableDimensions = {
        x: clickedTable.x,
        y: clickedTable.y,
        radiusX: clickedTable.radiusX,
        radiusY: clickedTable.radiusY,
        capacity: clickedTable.maxPeople,
        table_number: clickedTable.table_num
      };
      this.selectedTable = tableDimensions;
      this.selectTable(tableDimensions);
    }
  }

  selectTable(table: Table) {
    if(this.selectedTable.capacity >= this.reservation.number_of_people){
      this.message="";
    if (this.previousTable) {
      this.changeTableColor(this.previousTable.table_number, 'white');
    }
    this.selectedTable = table;
    this.changeTableColor(this.selectedTable.table_number, 'yellow');
    this.previousTable = this.selectedTable;
  }
  else{
    this.message="Ne mogu svi da stanu za taj sto."
  }
  }

  changeTableColor(tableNumber: number, color: string) {
    const table = this.layoutJSON.tables.find((t) => t.table_num === tableNumber);
    if (table) {
      const ellipse = {
        x: table.x,
        y: table.y,
        radiusX: table.radiusX,
        radiusY: table.radiusY,
        maxPeople: table.maxPeople,
        table_num: table.table_num
      };
      this.drawEllipse(this.context, ellipse, color);
    }
  }

  resizeCanvas() {
    const canvas: HTMLCanvasElement = this.myCanvas.nativeElement;
    const layout = this.layoutJSON;
    let maxWidth = Math.max(layout.kitchen.x + layout.kitchen.width, layout.toilet.x + layout.toilet.width);
    let maxHeight = Math.max(layout.kitchen.y + layout.kitchen.height, layout.toilet.y + layout.toilet.height);

    layout.tables.forEach((table: any) => {
      maxWidth = Math.max(maxWidth, table.x + table.radiusX * 2);
      maxHeight = Math.max(maxHeight, table.y + table.radiusY * 2);
    });
    canvas.width = maxWidth + 50;
    canvas.height = maxHeight + 50;
  }


  drawLayout(context: CanvasRenderingContext2D) {
    context.font = '15px Arial';
    context.textAlign = 'left';
    context.fillText("Restoran:"+this.restaurant.name, 20, 30);
    const dateOfReservation = new Date(this.reservation.date_time_start)
    context.textAlign = 'right';
    context.fillText(dateOfReservation.getDate() +'.'+ dateOfReservation.getMonth() +'.'+dateOfReservation.getFullYear() +" "+ dateOfReservation.getHours()+ ":"+ dateOfReservation.getMinutes()
    , this.myCanvas.nativeElement.width - 20, 30);

    context.beginPath();
    context.rect(10, 50, this.myCanvas.nativeElement.width - 20, this.myCanvas.nativeElement.height - 60);
    context.stroke();

    this.drawRectangle(context, this.layoutJSON.kitchen, 'КУХИЊА');
    this.drawRectangle(context, this.layoutJSON.toilet, 'ТОАЛЕТ');
    this.layoutJSON.tables.forEach((table: any) => this.drawEllipse(context, table));
  }

  drawRectangle(context: CanvasRenderingContext2D, rect: any, label: string) {
    context.beginPath();
    context.rect(rect.x, rect.y, rect.width, rect.height);
    context.fillStyle = '#CCCCCC';
    context.fill();
    context.stroke();
    context.fillStyle = '#000000';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    const textX = rect.x + rect.width / 2;
    const textY = rect.y + rect.height / 2;
    context.fillText(label, textX, textY);
  }

  drawEllipse(context: CanvasRenderingContext2D, ellipse: any, color?: string) {
    context.beginPath();
    context.ellipse(ellipse.x, ellipse.y, ellipse.radiusX, ellipse.radiusY, 0, 0, 2 * Math.PI);
    if (this.occupiedTablesNum.includes(ellipse.table_num)) {
      context.fillStyle = '#FF0000';
    } else if (color) {
      context.fillStyle = color;
    } else  {
      context.fillStyle = '#FFFFFF';
    }

    context.fill();
    context.stroke();
    context.fillStyle = '#000000';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(`${ellipse.maxPeople}`, ellipse.x, ellipse.y);
  }

  goBack(){
    sessionStorage.removeItem("rezervacija");
    this.router.navigate(['waiter-reservations'])
  }
  confirmReservation(){
    if(!this.occupiedTablesNum.includes(this.selectedTable.table_number)){
    this.reservationService.confirmReservation(this.reservation._id,this.waiter._id,this.selectedTable.table_number,"confirmed").subscribe((ok)=>{
      let table = this.selectedTable.table_number
      this.occupiedTablesNum.push(table);
      this.changeTableColor(table, 'red');
    })
  } else{
    this.message="Niste izabrali sto."
  }
  }
}


