import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BarcodeScanner } from '@capacitor-community/barcode-scanner';

@Component({
  selector: 'app-tela-inicio',
  templateUrl: './tela-inicio.page.html',
  styleUrls: ['./tela-inicio.page.scss'],
})
export class TelaInicioPage implements OnDestroy {

  content_visibility = ''
  camera_visibility = 'hidden'

  public camera_scan = false
  public check = false

  constructor(
    private router: Router
  ){}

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
    try {
      // verifica se a camera esta com permição
      const permission = await this.checkPermission();
      if(!permission) {
        return;
      }
      this.camera_scan = true
      this.check = false

      // remove o fundo dos elementos html
      await BarcodeScanner.hideBackground();
      this.content_visibility = 'hidden';
      this.camera_visibility = ''
      document.querySelector('body').classList.add('scanner-active');

      // le o qr code e guarda o valor 
      const result = await BarcodeScanner.startScan();

      this.check = true

      console.log(result);

      // mostra o fundo dos elementos html
      BarcodeScanner.showBackground();
      document.querySelector('body').classList.remove('scanner-active');
      this.content_visibility = '';
      this.camera_visibility = 'hidden'

      // apos a ler o qr code ele nevega o usuario para a pagina
      if(result?.hasContent) {
        this.check = true
        this.router.navigate([result.content])
        console.log(result.content);
      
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
