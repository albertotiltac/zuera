import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaginasubmenuPage } from './paginasubmenu.page';

const routes: Routes = [
  {
    path: '',
    component: PaginasubmenuPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaginasubmenuPageRoutingModule {}
