import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationsService } from '../services/reservations.service';
import { Reservation } from '../models/reservation';

@Component({
  selector: 'app-feedback-form',
  templateUrl: './feedback-form.component.html',
  styleUrls: ['./feedback-form.component.css']
})
export class FeedbackFormComponent implements OnInit {

  comment: string = "";
  grade: number = 0;
  reservation: Reservation = new Reservation();
  rating = 0;


  constructor(private rService: ReservationsService, private router: Router) { }

  ngOnInit() {
    let u = sessionStorage.getItem("guest");
    if(u!=null){
    let reservation_string = sessionStorage.getItem('reservation');
    if (reservation_string != null) {
      this.reservation = JSON.parse(reservation_string);
    }
    }
    else{
      this.router.navigate([''])
    }

  }

  onGradeChange(rating: number) {
    this.grade = rating;
    console.log('Rating:', this.grade);
  }

  addCommentAndGrade() {
    this.rService.addCommentAndGrade(this.reservation._id, this.comment, this.grade).subscribe((message) => {
      sessionStorage.removeItem('reservation');
      this.router.navigate(['guest-reservations'])

    }
    )
  }

}
