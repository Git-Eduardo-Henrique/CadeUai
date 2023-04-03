import { Component, OnDestroy } from '@angular/core';
// import { BarcodeScanner } from '@awesome-cordova-plugins/barcode-scanner/ngx';
import { BarcodeScanner } from '@capacitor-community/barcode-scanner';
import { DatabaseService } from '../services/database.service';
import { ActivatedRoute, Router } from '@angular/router';

import { ModalController, Platform } from '@ionic/angular';

import { LocalNotifications } from '@capacitor/local-notifications';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnDestroy {

  content_visibility = ''
  camera_visibility = 'hidden'

  public camera_scan = false
  public check = false

  public list_is_open = false

  public listamapas = this.database.arraymapas

  public image_path =  '' // armazena local do arquivo da imagem

  // opções para dar zoom a imagem no slide
  sliderOpt = {
    zoom: {
      maxRatio: 3.5,
    }
  } 
  
  constructor(
    // private camera : CameraService,
    private database : DatabaseService,
    private route : ActivatedRoute,
    private router: Router,
    private modalController: ModalController
  ) {}

  ngOnInit() {
    var id: any = String(this.route.snapshot.paramMap.get('id'))
    this.image_path = `assets/map-shopping/entry-${id}/entry${id}-inicio-${id}.png`
  }

  routeSelect(loja: string, modal: boolean){
    // coleta o id da pagina e monstra a imagem da rota até o setor

    var id: any = String(this.route.snapshot.paramMap.get('id'))
    this.image_path = `assets/map-shopping/entry-${id}/entry${id}-${loja}.png`

    this.list_is_open = false

    if (modal){
      this.modalController.dismiss()
    }
  }

  checar_lista(){
    if (this.list_is_open){
      this.list_is_open = false
    }
    else{
      this.list_is_open = true
    }
  }

  pesquisar_lojas(event: any){
    const resul1 = event.target.value.toLowerCase()
  
    if (resul1 != ''){
      this.listamapas = this.listamapas.filter(item => item.nomeloja.toLowerCase().indexOf(resul1) > -1)
    }
  
    else {
      this.listamapas = this.database.arraymapas
    }
  
  }

  async checkPermission() {
    try {
      // check or request permission
      const status = await BarcodeScanner.checkPermission({ force: true });
      if (status.granted) {
        // the user granted permission
        return true;
      }
      return false;
    } catch(e) {
      console.log(e);
    }
  }

  async startScan() {
    this.camera_scan = true
    this.check = false
    try {
      // verifica se a camera esta com permição
      const permission = await this.checkPermission();
      if(!permission) {
        return;
      }

      // remove o fundo dos elementos html
      await BarcodeScanner.hideBackground();
      this.content_visibility = 'hidden';
      this.camera_visibility = ''
      document.querySelector('body').classList.add('scanner-active');

      // le o qr code e guarda o valor 
      const result = await BarcodeScanner.startScan();

      console.log(result);

      // mostra o fundo dos elementos html
      BarcodeScanner.showBackground();
      document.querySelector('body').classList.remove('scanner-active');
      this.content_visibility = '';
      this.camera_visibility = 'hidden'

      // apos a ler o qr code ele nevega o usuario para a pagina
      if(result?.hasContent) {
        this.check = true
        setTimeout(() => {
          this.router.navigate([result.content])
          console.log(result.content);
        }, 1700);
      }
    } catch(e) {
      // mostra o erro
      console.log(e);
      this.stopScan();
    }
  }

  stopScan() {
    BarcodeScanner.showBackground();
    BarcodeScanner.stopScan();
    document.querySelector('body').classList.remove('scanner-active');
    this.content_visibility = ''
    this.camera_visibility = 'hidden'

    this.camera_scan = false
    this.check = false
  }

  ngOnDestroy(){
      this.stopScan();
  }
}