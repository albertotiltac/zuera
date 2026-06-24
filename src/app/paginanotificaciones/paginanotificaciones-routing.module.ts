import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaginanotificacionesPage } from './paginanotificaciones.page';

const routes: Routes = [
  {
    path: '',
    component: PaginanotificacionesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaginanotificacionesPageRoutingModule {}
