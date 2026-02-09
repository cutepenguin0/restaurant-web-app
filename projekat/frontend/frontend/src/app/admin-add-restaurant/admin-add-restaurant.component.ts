import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Layout } from '../models/layout';
import { LayoutRestaurantService } from '../services/layout-restaurant.service';
import { Restaurant } from '../models/restaurant';
import { Table } from '../models/table';
import { RestaurantService } from '../services/restaurant.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-add-restaurant',
  templateUrl: './admin-add-restaurant.component.html',
  styleUrls: ['./admin-add-restaurant.component.css']
})
export class AdminAddRestaurantComponent implements AfterViewInit {
  @ViewChild('myCanvas', { static: true }) myCanvas!: ElementRef<HTMLCanvasElement>;
  context!: CanvasRenderingContext2D;

  ngAfterViewInit(): void {
    const canvas: HTMLCanvasElement = this.myCanvas.nativeElement;
    this.context = canvas.getContext('2d') as CanvasRenderingContext2D;
  }

  nameForm: string = "";
  typeForm: string = "";
  addressForm: string = "";
  phoneForm: string = "";
  descriptionF: string = "";
  layoutJSON: Layout[] = [];

  constructor(private layoutService: LayoutRestaurantService, private restaurantService: RestaurantService , private router:Router) { }

  selectLayout(event: any): void {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const contents = e.target?.result as string;
          this.layoutJSON = JSON.parse(contents);
          if (this.context) {
            this.resizeCanvas();
            this.drawLayout(this.context);
          }
        } catch (error) {
          console.error('Error parsing JSON:', error);
        }
      };
      reader.readAsText(file);
    }
  }

  resizeCanvas() {
    const canvas: HTMLCanvasElement = this.myCanvas.nativeElement;
    const layout = this.layoutJSON[0];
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
    this.drawRectangle(context, this.layoutJSON[0].kitchen, 'KUHINJA');
    this.drawRectangle(context, this.layoutJSON[0].toilet, 'TOALET');
    this.layoutJSON[0].tables.forEach((table: any) => this.drawEllipse(context, table));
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

  drawEllipse(context: CanvasRenderingContext2D, ellipse: any) {
    context.beginPath();
    context.ellipse(ellipse.x, ellipse.y, ellipse.radiusX, ellipse.radiusY, 0, 0, 2 * Math.PI);
    context.fillStyle = '#FFFFFF';
    context.fill();
    context.stroke();
    context.fillStyle = '#000000';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(`${ellipse.maxPeople}`, ellipse.x, ellipse.y);
  }

  daysOfWeek = ['Ponedeljak', 'Utorak', 'Sreda', 'Cetvrtak', 'Petak', 'Subota', 'Nedelja'];
  workingHours: string[] = new Array(7);


  saveRestaurant() {
    const restaurantForm: Restaurant = new Restaurant();
    const tablesForRestaurant: Table[] = [];

    if (this.nameForm == "" || this.addressForm == '' || this.descriptionF == '' || this.layoutJSON.length == 0 || this.phoneForm == '' || this.typeForm == '') {
      alert('Morate uneti sve podatke.');
      return;
    }

    this.layoutJSON[0].tables.forEach((t, index) => {
      let table = new Table();
      table.table_number = index + 1;
      table.capacity = t.maxPeople;
      tablesForRestaurant.push(table);
    });

    restaurantForm.name = this.nameForm;
    restaurantForm.address = this.addressForm;
    restaurantForm.restaurant_description = this.descriptionF;
    restaurantForm.phone = this.phoneForm;
    restaurantForm.type = this.typeForm;
    restaurantForm.tables = tablesForRestaurant;
    restaurantForm.working_hours = this.workingHours;

    this.restaurantService.saveRestaurant(restaurantForm).subscribe((response: any) => {
      const restaurantId = response.id;
      this.layoutService.saveLayoutToMongoDB(this.layoutJSON[0], restaurantId).subscribe((ok) => {
        alert('Uspeh');
        this.router.navigate(['admin-pocetna']);
      })
    })
  }
}
