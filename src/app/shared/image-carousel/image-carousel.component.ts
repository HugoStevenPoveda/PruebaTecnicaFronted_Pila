import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-image-carousel',
  templateUrl: './image-carousel.component.html',
  styleUrls: ['./image-carousel.component.scss'],
})
export class ImageCarouselComponent {
  @Input() images: string[] = [];
  @Input() height = '220px';

  currentIndex = 0;

  get currentImage(): string {
    return this.images[this.currentIndex] ?? '';
  }

  prev(event: Event): void {
    event.stopPropagation();
    this.currentIndex = this.currentIndex === 0 ? this.images.length - 1 : this.currentIndex - 1;
  }

  next(event: Event): void {
    event.stopPropagation();
    this.currentIndex = this.currentIndex === this.images.length - 1 ? 0 : this.currentIndex + 1;
  }

  goTo(index: number, event: Event): void {
    event.stopPropagation();
    this.currentIndex = index;
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src =
      'https://placehold.co/400x220/0F1929/FFFFFF?text=Sin+imagen';
  }
}
