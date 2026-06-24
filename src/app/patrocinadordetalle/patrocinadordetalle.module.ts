import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PatrocinadordetallePageRoutingModule } from './patrocinadordetalle-routing.module';

import { PatrocinadordetallePage } from './patrocinadordetalle.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PatrocinadordetallePageRoutingModule
  ],
  declarations: [PatrocinadordetallePage]
})
export class PatrocinadordetallePageModule {}
