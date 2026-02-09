import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Waiter } from '../models/waiter';

@Injectable({
  providedIn: 'root'
})
export class WaiterService {

  constructor(private http: HttpClient) { }

  login(usernameF: string, passwordF: string) {
    const data = {
      username: usernameF,
      password: passwordF
    }
    return this.http.post<Waiter>("http://localhost:4000/waiters/login", data)
  }

  getAllWaiters() {
    return this.http.get<Waiter[]>("http://localhost:4000/waiters/getAllWaiters");
  }

  updateWaiter(id: string, usernameF: string, nameF: string, surnameF: string, addressF: string, emailF: string, phoneF: string, photoF: string) {
    const data = {
      _id: id, username: usernameF, name: nameF, surname: surnameF, address: addressF, email: emailF, phone: phoneF, photo: photoF
    }
    return this.http.post<Waiter>("http://localhost:4000/waiters/updateWaiter", data)
  }
  disapproveWaiter(u: string, a: string) {
    const data = {
      username: u, action: a
    }
    return this.http.post<any>("http://localhost:4000/waiters/disapproveWaiter", data)
  }

  changePassword(u: string, p: string) {
    const data = {
      username: u,
      newPassword: p
    }
    return this.http.post<any>("http://localhost:4000/waiters/changePassword", data)
  }

  findUser(u: string) {
    return this.http.get<Waiter>(`http://localhost:4000/waiters/getWaiter/${u}`);
  }

  registration(usernameF: string, passwordF: string, safety_questionF: string, safety_answerF: string, nameF: string, surnameF: string, genderF: string, addressF: string, phoneF: string, emailF: string, photo_nameF: string, account_statusF: string, restaurantF: string) {
    const data = {
      username: usernameF,
      password: passwordF,
      restaurant_id: restaurantF,
      safety_question: safety_questionF,
      safety_answer: safety_answerF,
      name: nameF,
      surname: surnameF,
      gender: genderF,
      address: addressF,
      phone: phoneF,
      email: emailF,
      photo: photo_nameF,
      status: account_statusF
    }
    return this.http.post<any>("http://localhost:4000/waiters/register", data)
  }
}

