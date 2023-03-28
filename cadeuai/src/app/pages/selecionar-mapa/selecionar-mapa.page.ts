import { Component } from '@angular/core';
import { CameraService } from 'src/app/services/camera.service';

@Component({
selector: 'app-selecionar-mapa',
templateUrl: './selecionar-mapa.page.html',
styleUrls: ['./selecionar-mapa.page.scss'],
})
export class SelecionarMapaPage {
  content_visibility = ''

constructor(private camera: CameraService) {}

async startScan() {
  this.camera.startScan(this.content_visibility)
}

ionViewWillLeave(){
  this.camera.stopScan(this.content_visibility)
}

}