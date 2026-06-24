import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaginasubmenuPageRoutingModule } from './paginasubmenu-routing.module';

import { PaginasubmenuPage } from './paginasubmenu.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaginasubmenuPageRoutingModule
  ],
  declarations: [PaginasubmenuPage]
})
export class PaginasubmenuPageModule {}
