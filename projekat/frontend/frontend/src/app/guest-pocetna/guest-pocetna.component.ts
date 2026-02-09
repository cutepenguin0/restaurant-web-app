import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GuestService } from '../services/guest.service';
import { Guest } from '../models/guest';

@Component({
  selector: 'app-guest-pocetna',
  templateUrl: './guest-pocetna.component.html',
  styleUrls: ['./guest-pocetna.component.css']
})
export class GuestPocetnaComponent implements OnInit {

  user: Guest = new Guest();
  photo: File | null = null;


  constructor(private guestService: GuestService, private router: Router, private http: HttpClient) { }
  ngOnInit(): void {
    let usernameLogin = sessionStorage.getItem('guest');
    if (usernameLogin != null) {
      this.user = JSON.parse(usernameLogin);
    }
  }



  logout() {
    sessionStorage.clear();
    this.router.navigate(['']);
  }
}



