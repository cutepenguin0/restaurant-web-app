import { Component } from '@angular/core';
import { WaiterService } from '../services/waiter.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import * as sha512 from 'js-sha512';
import { Guest } from '../models/guest';
import { GuestService } from '../services/guest.service';
import { Waiter } from '../models/waiter';
import { Restaurant } from '../models/restaurant';
import { RestaurantService } from '../services/restaurant.service';

@Component({
  selector: 'app-admin-add-waiter',
  templateUrl: './admin-add-waiter.component.html',
  styleUrls: ['./admin-add-waiter.component.css']
})
export class AdminAddWaiterComponent {

  username: string = "";
  password: string = "";
  safety_question: string = "";
  safety_answer: string = "";
  name: string = "";
  surname: string = "";
  gender: string = "";
  address: string = "";
  phone: string = "";
  email: string = "";
  profile_picture: string = "";
  restaurant: string = "";
  allRestaurants: Restaurant[] = [];
  account_status: string = "";
  allGuests: Guest[] = [];
  allWaiters: Waiter[] = [];
  photo: File | null = null;
  photo_name: string = "";
  free_username: boolean = true;

  email_already_exists: boolean = false;


  constructor(private router: Router, private guestService: GuestService, private waiterService: WaiterService, private http: HttpClient, private rService: RestaurantService) { }

  ngOnInit(): void {
    this.guestService.getAllGuests().subscribe((guests) => {
      this.allGuests = guests;
      this.waiterService.getAllWaiters().subscribe((waiters) => {
        this.allWaiters = waiters;
        this.rService.getAllRestaurants().subscribe((restaurants) => {
          this.allRestaurants = restaurants;
        })
      })
    })
  }



  provera_username() {
    let found = false;
    this.allGuests.forEach(g => {
      if (g.username == this.username) {
        found = true;
        this.free_username = false;
        return;
      }
    });
    this.allWaiters.forEach(w => {
      if (w.username == this.username) {
        found = true;
        this.free_username = false;
        return;
      }
    });
    if (!found) this.free_username = true;
  }


  lozinka_ponovo: boolean = false;
  lozinka6: boolean = false;
  lozinka10: boolean = false;
  lozinka_jedno_veliko: boolean = false;
  lozinka_tri_mala: boolean = false;
  lozinka_broj: boolean = false;
  lozinka_prvo_slovo: boolean = false;
  lozinka_karakter: boolean = false;
  lozinka_prazna: boolean = false;
  mail_pattern: boolean = true;

  provera_lozinke() {
    if (this.password == "") {
      this.lozinka_prazna = true;
    } else {
      this.lozinka_prazna = false;

      if (this.password.length < 6) {
        this.lozinka6 = true;
      } else {
        this.lozinka6 = false;
      }

      if (this.password.length > 10) {
        this.lozinka10 = true;
      } else {
        this.lozinka10 = false;
      }

      if (!/[A-Z]/.test(this.password)) {
        this.lozinka_jedno_veliko = true;
      } else {
        this.lozinka_jedno_veliko = false;
      }

      if ((this.password.match(/[a-z]/g) || []).length < 3) {
        this.lozinka_tri_mala = true;
      } else {
        this.lozinka_tri_mala = false;
      }

      if (!/\d/.test(this.password)) {
        this.lozinka_broj = true;
      } else {
        this.lozinka_broj = false;
      }

      if (!/[!@#$%^&*()~]/.test(this.password)) {
        this.lozinka_karakter = true;
      } else {
        this.lozinka_karakter = false;
      }

      if (!/^[A-Za-z]/.test(this.password)) {
        this.lozinka_prvo_slovo = true;
      } else {
        this.lozinka_prvo_slovo = false;
      }
    }
  }

  provera_mail() {
    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/.test(this.email)) this.mail_pattern = false;
    else this.mail_pattern = true;
    let found = false;
    this.allGuests.forEach(g => {
      if (g.email == this.email) {
        this.email_already_exists = true;
        found = true;
        return;
      }
    });
    this.allWaiters.forEach(w => {
      if (w.email == this.email) {
        this.email_already_exists = true;
        found = true;
        return;
      }
    });
    if (!found) this.email_already_exists = false;
  }


  images: File | null = null;
  greska_velicina = false;
  greska_load = false;
  defaultProfilePictureURL: string = 'defaultImage'
  selectImage(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      const image = new Image();
      this.images = file;
      image.src = URL.createObjectURL(file);
      image.onload = () => {
        const width = image.width;
        const height = image.height;

        if (width >= 100 && width <= 300 && height >= 100 && height <= 300) {
          this.greska_velicina = false;
          this.images = file;
        } else {
          this.greska_velicina = true;
          this.images = null;
        }
      };

      image.onerror = () => {
        this.greska_load = true;
        this.greska_velicina = false;
        this.images = null;
      };
    }
  }
  isFormValid(): boolean {
    return this.free_username && !this.lozinka_prazna && !this.lozinka6 && !this.lozinka10 && !this.lozinka_jedno_veliko &&
      !this.lozinka_tri_mala && !this.lozinka_prvo_slovo && !this.lozinka_karakter && !this.lozinka_broj &&
      this.mail_pattern && !this.email_already_exists &&
      !!this.name && !!this.surname && !!this.safety_question && !!this.safety_answer &&
      !!this.phone && !!this.email && !!this.username && !!this.password && !!this.gender &&
      !!this.address && !!this.restaurant;
  }

  registracija() {
    const formData = new FormData();
    if (this.images) {
      this.photo = this.images;
      formData.append('file', this.images, this.username + "_" + this.photo.name);
      this.photo_name = this.username + "_" + this.photo.name;
      this.http.post<any>('http://localhost:4000/uploads', formData).subscribe(
        (res) => console.log(res),
      )
    }
    else {
      this.photo_name = "";
    }
    this.account_status = "approved";
    this.waiterService.registration(this.username, sha512.sha512(this.password), this.safety_question, this.safety_answer, this.name, this.surname, this.gender, this.address, this.phone, this.email, this.photo_name, this.account_status, this.restaurant).subscribe((message) => {
      if (message != null) {
        alert("Uspešno ste registrovali konobara.");
        this.router.navigate(['admin-pocetna']);
      }
    })

  }

}


