import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as sha512 from 'js-sha512';
import { Guest } from '../models/guest';
import { Waiter } from '../models/waiter';
import { GuestService } from '../services/guest.service';
import { WaiterService } from '../services/waiter.service';
import { AdminService } from '../services/admin.service';
import { Admin } from '../models/admin';

@Component({
  selector: 'app-password-change',
  templateUrl: './password-change.component.html',
  styleUrls: ['./password-change.component.css']
})
export class PasswordChangeComponent implements OnInit {
  constructor(private router: Router, private guestService: GuestService, private waiterService: WaiterService, private adminService: AdminService) { }
  varijanta: string = "";
  korisnicko_upit: string = "";
  odgovor_upit: string = "";
  postoji_kime: boolean = true;
  postoji_lozinka: boolean = true;
  odgovor_tacan: boolean = false;
  korisnikG: Guest = new Guest();
  korisnikW: Waiter = new Waiter();
  korisnikA: Admin = new Admin();

  oldPassword: string = ""
  newPassword: string = "";
  newPassword2: string = "";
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

  ngOnInit(): void {
    this.varijanta = 'prva';
  }
  promeniVarijantu() {
    this.varijanta = 'druga';
  }

  provera_lozinke() {
    if (this.newPassword == "") {
      this.lozinka_prazna = true;
    } else {
      this.lozinka_prazna = false;

      if (this.newPassword.length < 6) {
        this.lozinka6 = true;
      } else {
        this.lozinka6 = false;
      }

      if (this.newPassword.length > 10) {
        this.lozinka10 = true;
      } else {
        this.lozinka10 = false;
      }

      if (!/[A-Z]/.test(this.newPassword)) {
        this.lozinka_jedno_veliko = true;
      } else {
        this.lozinka_jedno_veliko = false;
      }

      if ((this.newPassword.match(/[a-z]/g) || []).length < 3) {
        this.lozinka_tri_mala = true;
      } else {
        this.lozinka_tri_mala = false;
      }

      if (!/\d/.test(this.newPassword)) {
        this.lozinka_broj = true;
      } else {
        this.lozinka_broj = false;
      }

      if (!/[!@#$%^&*()~]/.test(this.newPassword)) {
        this.lozinka_karakter = true;
      } else {
        this.lozinka_karakter = false;
      }

      if (!/^[A-Za-z]/.test(this.newPassword)) {
        this.lozinka_prvo_slovo = true;
      } else {
        this.lozinka_prvo_slovo = false;
      }
    }
  }

  lozinka_opet: boolean = false;
  proveraIsteLozinke() {
    if (this.newPassword2 == "") this.lozinka_prazna = true;
    if (this.newPassword2 == this.newPassword) this.lozinka_opet = false;
    else this.lozinka_opet = true;
  }


  checkInputFields() {
    if (this.korisnicko_upit && this.oldPassword) {
      this.checkUsernameAndnewPassword();
    }
  }

  checkUsernameAndnewPassword() {
    if (!this.korisnicko_upit || !this.oldPassword) {
      return;
    }
    this.guestService.login(this.korisnicko_upit, sha512.sha512(this.oldPassword)).subscribe(
      (guest) => {
        if (guest) {
          this.postoji_kime = true;
          this.postoji_lozinka = true;
          this.korisnikG = guest;
        } else {
          this.waiterService.login(this.korisnicko_upit, sha512.sha512(this.oldPassword)).subscribe(
            (waiter) => {
              if (waiter) {
                this.postoji_kime = true;
                this.korisnikW = waiter;
                this.postoji_lozinka = true;
              } else {
                this.adminService.login(this.korisnicko_upit, sha512.sha512(this.oldPassword)).subscribe(
                  (admin) => {
                    if (admin) {
                      this.postoji_kime = true;
                      this.korisnikA = admin;
                      this.postoji_lozinka = true;
                    }
                    else {
                      this.postoji_kime = false;
                      this.postoji_lozinka = false;
                    }
                  }
                )

              }
            }
          );
        }
      },
    );
  }
  check_username() {
    this.guestService.findUser(this.korisnicko_upit).subscribe((user) => {
      if (user != null) {
        this.korisnikG = user;
        this.postoji_kime = true;
      }
      else {
        this.waiterService.findUser(this.korisnicko_upit).subscribe((user) => {
          if (user != null) {
            this.korisnikW = user;
            this.postoji_kime = true;
          }
          else { this.postoji_kime = false }
        })
      }
    })
  }
  proveri_odgovor() {
    if (
      this.odgovor_upit.toLowerCase() === this.korisnikG?.safety_answer.toLowerCase() ||
      this.odgovor_upit.toLowerCase() === this.korisnikW?.safety_answer.toLowerCase()
    ) {
      this.odgovor_tacan = true;
    } else {
      this.odgovor_tacan = false;
    }
  }

  promeniLozinku() {
    if (
     this.korisnicko_upit == "" ||
      this.lozinka6 ||
      this.lozinka10 ||
      this.lozinka_prvo_slovo ||
      this.lozinka_broj ||
      this.lozinka_karakter ||
      this.lozinka_tri_mala ||
      this.lozinka_opet
    ) {
      return;
    }

    if (this.korisnikG.username != "") {
      this.guestService.changePassword(this.korisnicko_upit, sha512.sha512(this.newPassword)).subscribe(
        (message) => {
          alert("Uspešno ste promenili lozinku.");
          this.router.navigate([""]);
        }
      );
    } else if (this.korisnikG.username != "") {
      this.waiterService.changePassword(this.korisnicko_upit, sha512.sha512(this.newPassword)).subscribe(
        (message) => {
          alert("Uspešno ste promenili lozinku.");
          this.router.navigate([""]);
        }
      );
    } else if (this.korisnikA.username != "") {
      this.adminService.changePassword(this.korisnicko_upit, sha512.sha512(this.newPassword)).subscribe(
        (message) => {
          alert("Uspešno ste promenili lozinku.");
          this.router.navigate([""]);
        }
      );
    } else return;
  }
}

