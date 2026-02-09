import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Restaurant } from '../models/restaurant';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  saveRestaurant(restaurant: Restaurant) {
    return this.http.post<string>("http://localhost:4000/restaurants/saveRestaurant",{restaurant});
  }

  constructor(private http: HttpClient) { }

  getAllRestaurants() {
    return this.http.get<Restaurant[]>("http://localhost:4000/restaurants/getAllRestaurants");
  }

  getRestaurantById(id: string){
    return this.http.get<Restaurant>(`http://localhost:4000/restaurants/getRestaurantById/${id}`);

  }
}


