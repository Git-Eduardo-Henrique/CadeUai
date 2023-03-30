import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MapasSalvosPageRoutingModule } from './mapas-salvos-routing.module';

import { MapasSalvosPage } from './mapas-salvos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MapasSalvosPageRoutingModule
  ],
  declarations: [MapasSalvosPage]
})
export class MapasSalvosPageModule {}
