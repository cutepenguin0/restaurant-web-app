import { Component } from '@angular/core';
import { GuestService } from '../services/guest.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Guest } from '../models/guest';
import { Waiter } from '../models/waiter';
import { WaiterService } from '../services/waiter.service';
import { Admin } from '../models/admin';

@Component({
  selector: 'app-waiter-update-info',
  templateUrl: './waiter-update-info.component.html',
  styleUrls: ['./waiter-update-info.component.css']
})
export class WaiterUpdateInfoComponent {

  admin:Admin = new Admin();
  allWaiters: Waiter[] = [];
  username: string = "";
  name: string = "";
  surname: string = "";
  email: string = "";
  phone: string = "";
  address: string = "";
  mail_pattern: boolean = true;
  email_already_exists: boolean = false;
  allGuests: Guest[] = [];
  user: Waiter = new Waiter();
  images: File | null = null;
  imeSlike: string = "";
  greska_velicina = false;
  greska_load = false;
  defaultProfilePictureURL: string = 'defaultImage'
  newUser: Waiter = new Waiter();

  constructor(private guestService: GuestService, private waiterService: WaiterService, private http: HttpClient, private router: Router) { }
  ngOnInit(): void {
    let admin = sessionStorage.getItem('admin');
    if(admin !=null){
      this.admin = JSON.parse(admin)
    }
    let user = sessionStorage.getItem('waiter');
    if (user != null) {
      this.user = JSON.parse(user);

      this.guestService.getAllGuests().subscribe((data) => {
        if (data != null) this.allGuests = data;

      }
      )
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
      sessionStorage.removeItem("waiter");
      this.router.navigate(['admin-pocetna'])
    }
    else{
    this.router.navigate(['waiter-pocetna'])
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
      )
    }
    else { this.imeSlike = this.user.photo }
    if (this.name == "") this.name = this.user.name;
    if (this.surname == "") this.surname = this.user.surname;
    if (this.address == "") this.address = this.user.address;
    if (this.email == "") this.email = this.user.email;
    if (this.phone == "") this.phone = this.user.phone;
    this.waiterService.updateWaiter(this.user._id, this.user.username, this.name, this.surname, this.address, this.email, this.phone, this.imeSlike).subscribe(
      (res) => {
        if(this.admin.username !=""){
          sessionStorage.removeItem("waiter");
          this.router.navigate(['admin-pocetna'])
        }
        else{
        sessionStorage.removeItem("waiter");
        this.newUser = res;
        sessionStorage.setItem("waiter", JSON.stringify(this.newUser))
        this.router.navigate(['waiter-pocetna']);
      }
  })
  }

}
