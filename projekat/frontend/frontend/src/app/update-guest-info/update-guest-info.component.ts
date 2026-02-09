import { Component, OnInit } from '@angular/core';
import { GuestService } from '../services/guest.service';
import { Guest } from '../models/guest';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { WaiterService } from '../services/waiter.service';
import { Waiter } from '../models/waiter';
import { Admin } from '../models/admin';

@Component({
  selector: 'app-update-guest-info',
  templateUrl: './update-guest-info.component.html',
  styleUrls: ['./update-guest-info.component.css']
})
export class UpdateGuestInfoComponent implements OnInit {

  admin: Admin = new Admin();
  allWaiters: Waiter[] = [];
  username: string = "";
  name: string = "";
  surname: string = "";
  email: string = "";
  phone: string = "";
  address: string = "";
  card_number: number = 0;
  mail_pattern: boolean = true;
  email_already_exists: boolean = false;
  allGuests: Guest[] = [];
  user: Guest = new Guest();
  images: File | null = null;
  imeSlike: string = "";
  greska_velicina = false;
  greska_load = false;
  defaultProfilePictureURL: string = 'defaultImage'
  newUser: Guest = new Guest();


  constructor(private guestService: GuestService, private waiterService: WaiterService, private http: HttpClient, private router: Router) { }
  ngOnInit(): void {
    let admin = sessionStorage.getItem('admin');
    if(admin !=null){
      this.admin = JSON.parse(admin)
    }
    let user = sessionStorage.getItem('guest');
    if (user != null) {
      this.user = JSON.parse(user);

    this.guestService.getAllGuests().subscribe((data) => {
      if (data != null) this.allGuests = data;

    })
    this.waiterService.getAllWaiters().subscribe((data) => {
      if (data != null) this.allWaiters = data;
    })
  }
  else {
    this.router.navigate([''])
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

  odustani() {
    if(this.admin.username !=""){
      sessionStorage.removeItem("guest");
      this.router.navigate(['admin-pocetna'])
    }
    else{

    this.router.navigate(['guest-pocetna'])
    }
  }

  update() {

    const formData = new FormData();
    if (this.images) {
      const photo = this.images;
      formData.append('file', this.images, this.user.username + "_" + photo.name);
      this.imeSlike = this.user.username + "_" + photo.name;
      this.http.post<any>('http://localhost:4000/uploads', formData).subscribe(
        (res) => console.log(res),
        (err) => console.log(err)
      )
    }
    else { this.imeSlike = this.user.photo }
    if (this.name == "") this.name = this.user.name;
    if (this.surname == "") this.surname = this.user.surname;
    if (this.address == "") this.address = this.user.address;
    if (this.email == "") this.email = this.user.email;
    if (this.phone == "") this.phone = this.user.phone;
    if (this.card_number == 0) this.card_number = this.user.card_number;
    this.guestService.updateGuest(this.user._id, this.user.username, this.name, this.surname, this.address, this.email, this.phone, this.card_number, this.imeSlike).subscribe(
      (res) => {
        if(this.admin.username !=""){
          sessionStorage.removeItem("guest");
          this.router.navigate(['admin-pocetna'])
        }
        else{
        sessionStorage.removeItem("guest");
        this.newUser = res;
        sessionStorage.setItem("guest", JSON.stringify(this.newUser))
        this.router.navigate(['guest-pocetna']);
        }
      }
    )
  }


}
