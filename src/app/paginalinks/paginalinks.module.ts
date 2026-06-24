import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaginalinksPageRoutingModule } from './paginalinks-routing.module';

import { PaginalinksPage } from './paginalinks.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaginalinksPageRoutingModule
  ],
  declarations: [PaginalinksPage]
})
export class PaginalinksPageModule {}
