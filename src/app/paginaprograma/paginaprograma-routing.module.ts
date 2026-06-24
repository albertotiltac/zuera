import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaginaprogramaPage } from './paginaprograma.page';

const routes: Routes = [
  {
    path: '',
    component: PaginaprogramaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaginaprogramaPageRoutingModule {}
