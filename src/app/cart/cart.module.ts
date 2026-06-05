import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';

import { CartSidebarComponent } from './cart-sidebar/cart-sidebar.component';

@NgModule({
  declarations: [CartSidebarComponent],
  imports: [CommonModule, MatIconModule, MatButtonModule, MatDividerModule, MatTooltipModule],
  exports: [CartSidebarComponent],
})
export class CartModule {}
