import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { GuestPocetnaComponent } from './guest-pocetna/guest-pocetna.component';
import { WaiterPocetnaComponent } from './waiter-pocetna/waiter-pocetna.component';
import { GuestRegistrationComponent } from './guest-registration/guest-registration.component';
import { PasswordChangeComponent } from './password-change/password-change.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { PocetnaComponent } from './pocetna/pocetna.component';
import { UpdateGuestInfoComponent } from './update-guest-info/update-guest-info.component';
import { GuestRestaurantsComponent } from './guest-restaurants/guest-restaurants.component';
import { RestaurantDetailsComponent } from './restaurant-details/restaurant-details.component';
import { GuestReservationsComponent } from './guest-reservations/guest-reservations.component';
import { GuestDeliveryComponent } from './guest-delivery/guest-delivery.component';
import { WaiterUpdateInfoComponent } from './waiter-update-info/waiter-update-info.component';
import { WaiterStatisticsComponent } from './waiter-statistics/waiter-statistics.component';
import { WaiterDeliveryComponent } from './waiter-delivery/waiter-delivery.component';
import { WaiterReservationsComponent } from './waiter-reservations/waiter-reservations.component';
import { AdminPocetnaComponent } from './admin-pocetna/admin-pocetna.component';
import { FeedbackFormComponent } from './feedback-form/feedback-form.component';
import { AdminAddWaiterComponent } from './admin-add-waiter/admin-add-waiter.component';
import { CanvasRestaurantComponent } from './canvas-restaurant/canvas-restaurant.component';
import { AdminAddRestaurantComponent } from './admin-add-restaurant/admin-add-restaurant.component';
import { authenticationGuardGuard } from './services/authentication-guard.guard';

const routes: Routes = [
  {path:'', title:'Kutak dobre hrane',component: PocetnaComponent},
  {path:'login',title: 'Kutak dobre hrane',component:LoginComponent},
  { path: 'guest-pocetna', title: 'Kutak dobre hrane', component: GuestPocetnaComponent, canActivate: [authenticationGuardGuard], data: { expectedRole: 'guest' } },
  { path: 'waiter-pocetna',title: 'Kutak dobre hrane', component: WaiterPocetnaComponent, canActivate: [authenticationGuardGuard], data: { expectedRole: 'waiter' } },
  {path:'guest-registration',title: 'Kutak dobre hrane',component:GuestRegistrationComponent},
  {path:'password-change', title: 'Kutak dobre hrane',component:PasswordChangeComponent},
  {path:'feedback-form', title: 'Kutak dobre hrane',component:FeedbackFormComponent, canActivate: [authenticationGuardGuard], data: { expectedRole: 'guest' } },
  {path:'admin-login', title: 'Kutak dobre hrane',component:AdminLoginComponent},
  {path:'guest-update-info', title: 'Kutak dobre hrane', component:UpdateGuestInfoComponent },
  {path:'guest-restaurants', title: 'Kutak dobre hrane',component:GuestRestaurantsComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'guest' } },
  {path:'restaurant-details', title: 'Kutak dobre hrane',component:RestaurantDetailsComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'guest' } },
  {path:'guest-reservations', title: 'Kutak dobre hrane',component:GuestReservationsComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'guest' } },
  {path:'guest-delivery', title: 'Kutak dobre hrane',component:GuestDeliveryComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'guest' } },
  {path:'waiter-update-info', title: 'Kutak dobre hrane',component:WaiterUpdateInfoComponent },
  {path:'waiter-statistics', title: 'Kutak dobre hrane',component:WaiterStatisticsComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'waiter' } },
  {path:'waiter-delivery', title: 'Kutak dobre hrane',component:WaiterDeliveryComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'waiter' } },
  {path:'waiter-reservations', title: 'Kutak dobre hrane',component:WaiterReservationsComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'waiter' } },
  {path:'admin-pocetna', title: 'Kutak dobre hrane', component:AdminPocetnaComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'admin' } },
  {path:'admin-pocetna/admin-add-waiter', title: 'Kutak dobre hrane',component:AdminAddWaiterComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'admin' } },
  {path:'canvas-restaurant' , title: 'Kutak dobre hrane',component:CanvasRestaurantComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'waiter' } },
  {path:'admin-pocetna/admin-add-restaurant', title: 'Kutak dobre hrane',component:AdminAddRestaurantComponent , canActivate: [authenticationGuardGuard], data: { expectedRole: 'admin' } },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
