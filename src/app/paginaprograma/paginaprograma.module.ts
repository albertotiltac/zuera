import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaginaprogramaPageRoutingModule } from './paginaprograma-routing.module';

import { PaginaprogramaPage } from './paginaprograma.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaginaprogramaPageRoutingModule
  ],
  declarations: [PaginaprogramaPage]
})
export class PaginaprogramaPageModule {}
