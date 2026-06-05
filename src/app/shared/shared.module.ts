import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { ImageCarouselComponent } from './image-carousel/image-carousel.component';
import { StarRatingComponent } from './star-rating/star-rating.component';

@NgModule({
  declarations: [ImageCarouselComponent, StarRatingComponent],
  imports: [CommonModule, MatIconModule, MatButtonModule],
  exports: [ImageCarouselComponent, StarRatingComponent],
})
export class SharedModule {}
