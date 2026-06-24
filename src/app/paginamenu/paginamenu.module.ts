import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaginamenuPageRoutingModule } from './paginamenu-routing.module';

import { PaginamenuPage } from './paginamenu.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaginamenuPageRoutingModule
  ],
  declarations: [PaginamenuPage]
})
export class PaginamenuPageModule {}
