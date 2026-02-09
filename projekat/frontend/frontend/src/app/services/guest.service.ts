import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Guest } from '../models/guest';

@Injectable({
  providedIn: 'root'
})
export class GuestService {

  constructor(private http: HttpClient) { }

  login(usernameF: string, passwordF: string) {
    const data = {
      username: usernameF,
      password: passwordF
    }
    return this.http.post<Guest>("http://localhost:4000/guests/login", data)
  }
  changePassword(u: string, p: string) {
    const data = {
      username: u,
      newPassword: p
    }
    return this.http.post<any>("http://localhost:4000/guests/changePassword", data)
  }

  getAllGuests() {
    return this.http.get<Guest[]>("http://localhost:4000/guests/getAllGuests");
  }
  getGuestsWaitingForRegistration() {
    return this.http.get<Guest[]>("http://localhost:4000/guests/guestsWaitingForRegistration")
  }
  approvingGuest(u: string, a: string) {
    const data = {
      username: u, action: a
    }
    return this.http.post<any>("http://localhost:4000/guests/approvingGuest", data)
  }

  findUser(u: string) {
    return this.http.get<Guest>(`http://localhost:4000/guests/getGuest/${u}`);
  }

  updateNumberOfNotShowingForGuest(guest: string){
    return this.http.get<any>(`http://localhost:4000/guests/updateNumberOfNotShowingForGuest/${guest}`);

  }

  registration(usernameF: string, passwordF: string, safety_questionF: string, safety_answerF: string, nameF: string, surnameF: string, genderF: string, addressF: string, phoneF: string, emailF: string, number_of_unfulfilled_reservationsF: number, card_numberF: number, photo_nameF: string, account_statusF: string) {
    const data = {
      username: usernameF,
      password: passwordF,
      safety_question: safety_questionF,
      safety_answer: safety_answerF,
      name: nameF,
      surname: surnameF,
      gender: genderF,
      address: addressF,
      phone: phoneF,
      email: emailF,
      number_of_unfulfilled_reservations: number_of_unfulfilled_reservationsF,
      card_number: card_numberF,
      photo_name: photo_nameF,
      account_status: account_statusF
    }
    return this.http.post<any>("http://localhost:4000/guests/register", data)
  }

  updateGuest(id: string, usernameF: string, nameF: string, surnameF: string, addressF: string, emailF: string, phoneF: string, card_numberF: number, photoF: string) {
    const data = {
      _id: id, username: usernameF, name: nameF, surname: surnameF, address: addressF, email: emailF, phone: phoneF, card_number: card_numberF, photo: photoF
    }
    return this.http.post<Guest>("http://localhost:4000/guests/updateGuest", data)
  }
}


