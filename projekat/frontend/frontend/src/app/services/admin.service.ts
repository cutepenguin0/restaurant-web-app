import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Admin } from '../models/admin';
import { Guest } from '../models/guest';

@Injectable({
  providedIn: 'root'
})
export class AdminService {


  constructor(private http: HttpClient) { }

  login(usernameF: string, passwordF: string) {
    const data = {
      username: usernameF,
      password: passwordF
    }
    return this.http.post<Admin>("http://localhost:4000/admin/login", data)
  }

  changePassword(u: string, p: string) {
    const data = {
      username: u,
      newPassword: p
    }
    return this.http.post<any>("http://localhost:4000/admin/changePassword", data)
  }

}
