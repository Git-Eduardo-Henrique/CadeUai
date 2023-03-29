import { Component, OnInit } from '@angular/core';
import { CameraService } from 'src/app/services/camera.service';

@Component({
  selector: 'app-tela-inicio',
  templateUrl: './tela-inicio.page.html',
  styleUrls: ['./tela-inicio.page.scss'],
})
export class TelaInicioPage {
  content_visibility = ''

  constructor(
    private camera: CameraService
  ) { }

  async startScan() {
    this.camera.startScan(this.content_visibility)
  }
  
  ionViewWillLeave(){
    this.camera.stopScan(this.content_visibility)
  }
}
