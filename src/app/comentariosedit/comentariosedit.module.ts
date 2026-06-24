import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ComentarioseditPageRoutingModule } from './comentariosedit-routing.module';

import { ComentarioseditPage } from './comentariosedit.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ComentarioseditPageRoutingModule
  ],
  declarations: [ComentarioseditPage]
})
export class ComentarioseditPageModule {}
