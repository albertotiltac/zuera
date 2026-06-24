import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DetalleprogramaPageRoutingModule } from './detalleprograma-routing.module';

import { DetalleprogramaPage } from './detalleprograma.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetalleprogramaPageRoutingModule
  ],
  declarations: [DetalleprogramaPage]
})
export class DetalleprogramaPageModule {}
