import { Component, EventEmitter, Output } from '@angular/core';
import { faStar } from '@fortawesome/free-solid-svg-icons/faStar'

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.css']
})
export class StarRatingComponent {

  @Output() ratingChanged = new EventEmitter<number>();
  faStar = faStar;
  rating = 0;
  stars = Array(5).fill(0);

  setRating(value: number) {
    this.rating = value;
    this.ratingChanged.emit(this.rating);
  }
}
