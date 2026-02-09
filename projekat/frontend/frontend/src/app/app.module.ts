import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import { LoginComponent } from './login/login.component';
import { GuestPocetnaComponent } from './guest-pocetna/guest-pocetna.component';
import { WaiterPocetnaComponent } from './waiter-pocetna/waiter-pocetna.component';
import { GuestRegistrationComponent } from './guest-registration/guest-registration.component';
import { PasswordChangeComponent } from './password-change/password-change.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { PocetnaComponent } from './pocetna/pocetna.component'
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { UpdateGuestInfoComponent } from './update-guest-info/update-guest-info.component';
import { GuestRestaurantsComponent } from './guest-restaurants/guest-restaurants.component';
import { RestaurantDetailsComponent } from './restaurant-details/restaurant-details.component';
import { TableReservationFormComponent } from './table-reservation-form/table-reservation-form.component';
import { GuestReservationsComponent } from './guest-reservations/guest-reservations.component';
import { GuestDeliveryComponent } from './guest-delivery/guest-delivery.component';
import { WaiterUpdateInfoComponent } from './waiter-update-info/waiter-update-info.component';
import { WaiterStatisticsComponent } from './waiter-statistics/waiter-statistics.component';
import { WaiterDeliveryComponent } from './waiter-delivery/waiter-delivery.component';
import { WaiterReservationsComponent } from './waiter-reservations/waiter-reservations.component';
import { BarChartComponent } from './bar-chart/bar-chart.component';
import { NgChartsModule } from 'ng2-charts';
import { PieChartComponent } from './pie-chart/pie-chart.component';
import { HistogramChartComponent } from './histogram-chart/histogram-chart.component';
import { AdminPocetnaComponent } from './admin-pocetna/admin-pocetna.component';
import { AdminAddWaiterComponent } from './admin-add-waiter/admin-add-waiter.component';
import { FeedbackFormComponent } from './feedback-form/feedback-form.component';
import { StarRatingComponent } from './star-rating/star-rating.component';
import { CanvasRestaurantComponent } from './canvas-restaurant/canvas-restaurant.component';
import { AdminAddRestaurantComponent } from './admin-add-restaurant/admin-add-restaurant.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    GuestPocetnaComponent,
    WaiterPocetnaComponent,
    GuestRegistrationComponent,
    PasswordChangeComponent,
    AdminLoginComponent,
    PocetnaComponent,
    UpdateGuestInfoComponent,
    GuestRestaurantsComponent,
    RestaurantDetailsComponent,
    TableReservationFormComponent,
    GuestReservationsComponent,
    GuestDeliveryComponent,
    WaiterUpdateInfoComponent,
    WaiterStatisticsComponent,
    WaiterDeliveryComponent,
    WaiterReservationsComponent,
    BarChartComponent,
    PieChartComponent,
    HistogramChartComponent,
    AdminPocetnaComponent,
    AdminAddWaiterComponent,
    FeedbackFormComponent,
    StarRatingComponent,
    CanvasRestaurantComponent,
    AdminAddRestaurantComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    FontAwesomeModule,
    NgChartsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
