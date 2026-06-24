import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaginalinksPage } from './paginalinks.page';

const routes: Routes = [
  {
    path: '',
    component: PaginalinksPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaginalinksPageRoutingModule {}
