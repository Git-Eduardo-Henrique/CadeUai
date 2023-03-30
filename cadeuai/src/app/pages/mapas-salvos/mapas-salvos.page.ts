import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-mapas-salvos',
  templateUrl: './mapas-salvos.page.html',
  styleUrls: ['./mapas-salvos.page.scss'],
})
export class MapasSalvosPage {
  public open : boolean

  constructor() { }

  change_open(){
    if (this.open){
      this.open = false
    }
    else{
      this.open = true
    }
  }

  ionViewDidEnter(){
    this.open = false
  }
}
