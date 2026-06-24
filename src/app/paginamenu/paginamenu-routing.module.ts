import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaginamenuPage } from './paginamenu.page';

const routes: Routes = [
  {
    path: '',
    component: PaginamenuPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaginamenuPageRoutingModule {}
