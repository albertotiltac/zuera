import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaginanotificacionesPageRoutingModule } from './paginanotificaciones-routing.module';

import { PaginanotificacionesPage } from './paginanotificaciones.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaginanotificacionesPageRoutingModule
  ],
  declarations: [PaginanotificacionesPage]
})
export class PaginanotificacionesPageModule {}
