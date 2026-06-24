import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DetalleprogramaPage } from './detalleprograma.page';

const routes: Routes = [
  {
    path: '',
    component: DetalleprogramaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DetalleprogramaPageRoutingModule {}
