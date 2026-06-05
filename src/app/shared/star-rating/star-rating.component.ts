import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.scss'],
})
export class StarRatingComponent {
  @Input() rating = 0;
  readonly maxStars = 5;

  get stars(): Array<'full' | 'half' | 'empty'> {
    return Array.from({ length: this.maxStars }, (_, i) => {
      const threshold = i + 1;
      if (this.rating >= threshold) return 'full';
      if (this.rating >= threshold - 0.5) return 'half';
      return 'empty';
    });
  }

  iconFor(type: 'full' | 'half' | 'empty'): string {
    const map = { full: 'star', half: 'star_half', empty: 'star_border' };
    return map[type];
  }
}
