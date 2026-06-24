import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PatrocinadordetallePage } from './patrocinadordetalle.page';

const routes: Routes = [
  {
    path: '',
    component: PatrocinadordetallePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PatrocinadordetallePageRoutingModule {}
