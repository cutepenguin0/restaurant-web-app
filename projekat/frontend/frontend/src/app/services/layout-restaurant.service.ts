import { Injectable } from '@angular/core';
import { Layout } from '../models/layout';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class LayoutRestaurantService {
  getLayoutOfRestaurant(_idF: string | undefined ) {
    const data={
      _id: _idF
    }
    return this.http.post<Layout>("http://localhost:4000/layout/getLayout" , data);
  }
  constructor(private http: HttpClient) { }

  saveLayoutToMongoDB(layout: Layout ,id: string) {
    const data = {
      layout : layout,
      id: id
    }
    return this.http.post<any>("http://localhost:4000/layout/saveLayoutToMongoDB" , data);
  }


}
