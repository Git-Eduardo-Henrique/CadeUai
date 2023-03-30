import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MapasSalvosPage } from './mapas-salvos.page';

const routes: Routes = [
  {
    path: '',
    component: MapasSalvosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MapasSalvosPageRoutingModule {}
