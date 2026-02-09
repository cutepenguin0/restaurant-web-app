import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';
import { Table } from '../models/table';

@Injectable({
  providedIn: 'root'
})
export class ReservationsService {
  confirmReservation(_Rid: string,_Wid: string, table_number: number, arg2: string) {
    const data={
      reservation_id: _Rid,
      waiter_id: _Wid,
      table_num: table_number,
      status: arg2
    }
    return this.http.post<any>("http://localhost:4000/reservations/confirmReservation" ,data);
  }
  extendReservation(rid: string, newEndingTimeF: Date) {
    const data ={
          rid: rid,
          newEndingTime: newEndingTimeF
      }

    return this.http.post<any>("http://localhost:4000/reservations/extendReservation" ,data);
  }
  confirmGuestArrival(_id: string, statusF:boolean) {
    const data = {
      rId: _id,
      status:statusF
    }
    return this.http.post<any>("http://localhost:4000/reservations/confirmGuestArrival", data);
  }


  cancelReservationWaiter(_id: string, reasonForCancellation: string) {

    const data = {
      rId: _id,
      reason: reasonForCancellation
    }
    return this.http.post<any>("http://localhost:4000/reservations/cancelReservationWaiter", data);
  }
  acceptReservationWaiter(_id: string , waiter_id: string) {
    const data = {
      rId: _id,
      wId: waiter_id
    }
    return this.http.post<any>("http://localhost:4000/reservations/acceptReservationWaiter", data);
  }

  constructor(private http: HttpClient) { }

  getReservationsNumber(numDays: number) {
    const data = { number: numDays }
    return this.http.post<number>("http://localhost:4000/reservations/getReservationsNumber", data);
  }

  getReservationsByUser(userId: string) {
    return this.http.get<Reservation[]>(`http://localhost:4000/reservations/getReservationsForUser/${userId}`);
  }
  getReservationsForWaiter(waiterId: string) {
    return this.http.get<Reservation[]>(`http://localhost:4000/reservations/getReservationsForWaiter/${waiterId}`);
  }

  cancelReservation(r: Reservation) {
    let resId = r._id;
    return this.http.get<any>(`http://localhost:4000/reservations/cancelReservation/${resId}`);
  }

  getReservationsForRestaurant(restaurant_id: string) {
    return this.http.get<Reservation[]>(`http://localhost:4000/reservations/getReservationsForRestaurant/${restaurant_id}`);
  }

  addCommentAndGrade(idF: string, c: string, g: number) {
    const data = { id: idF, comment: c, grade: g }
    return this.http.post<any>("http://localhost:4000/reservations/addCommentAndGrade", data);
  }

  checkIfTableIsAvailable(restaurantIdF: string,tableNumF: number,combinedDateF: Date, combinedDateEndF: Date){
    const data = {
      restaurant_id: restaurantIdF,
      dateTimeStart: combinedDateF,
      dateTimeEnd : combinedDateEndF,
      tableNum :tableNumF
    };

    return this.http.post<Reservation>("http://localhost:4000/reservations/checkIfTableIsAvailable",data);

  }

  getTablesForSpecificTime(restaurantIdF: string,combinedDateF: Date, combinedDateEndF: Date){
    const data = {
      restaurant_id: restaurantIdF,
      dateTimeStart: combinedDateF,
      dateTimeEnd : combinedDateEndF,
    };

    return this.http.post<number[]>("http://localhost:4000/reservations/getTablesForSpecificTime",data);

  }

  addReservation(reservation : Reservation){
    const data = {r : reservation }
    return this.http.post<any>("http://localhost:4000/reservations/addReservation", data);
  }
}
