import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { GuestService } from '../services/guest.service';
import { WaiterService } from '../services/waiter.service';
import * as sha512 from 'js-sha512';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private router: Router, private guestService: GuestService, private waiterService: WaiterService) { }
  username: string = "";
  password: string = "";
  message: string = "";
  login() {
    if(this.username =="" || this.password==""){
      this.message="Morate popuniti polja."
      return;
    }
    sessionStorage.clear();
    this.guestService.login(this.username, sha512.sha512(this.password)).subscribe((guestDB) => {
      if (guestDB != null) {
        if (guestDB.account_status == "approved") {
          sessionStorage.setItem("guest", JSON.stringify(guestDB));
          this.router.navigate(['guest-pocetna']);
        }
        else if (guestDB.account_status == "blocked") {
          this.message = "Ovaj nalog je blokiran."
        }
        else if (guestDB.account_status == "pending") {
          this.message = "Ovaj nalog ceka na odobrenje od strane admina."
        }
        else if (guestDB.account_status == "denied") {
          this.message = "Admin je odbio zahtev za kreiranje ovog nalog."
        }
        else if (guestDB.account_status == "deactivated") {
          this.message = "Ovaj nalog je deaktiviran."
        }
      }
    })
    this.waiterService.login(this.username, sha512.sha512(this.password)).subscribe((waiterDB) => {
      if (waiterDB != null) {
        sessionStorage.setItem("waiter", JSON.stringify(waiterDB));
        this.router.navigate(['waiter-pocetna']);
      }
    })
    this.message = "Korisnik ne postoji."
  }
}
