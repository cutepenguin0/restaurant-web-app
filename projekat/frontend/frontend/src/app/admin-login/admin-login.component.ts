import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from '../services/admin.service';
import * as sha512 from 'js-sha512';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {
  constructor(private router: Router, private adminService: AdminService) { }
  username: string = "";
  password: string = "";
  message: string = "";
  login() {

    this.adminService.login(this.username, sha512.sha512(this.password)).subscribe((adminDB) => {
      if (adminDB != null) {
        sessionStorage.setItem("admin", JSON.stringify(adminDB));
        this.router.navigate(['admin-pocetna']);
      }
    })
    this.message = "Korisnik ne postoji."
  }
}

