import { Injectable } from '@angular/core';
import { BarcodeScanner } from '@capacitor-community/barcode-scanner';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class CameraService {

  constructor(
    private router: Router,
    private alertController: AlertController
    ) { }

  async alerta_erro_camera() {
    const alert = await this.alertController.create({
      header: 'Camera não encontrada',
      message: 'This is an alert!',
      buttons: ['OK'],
    });

    await alert.present();
  }
  async checkPermission() {
    
    console.log("bora checar")
    try {
      // check or request permission

      const status = await BarcodeScanner.checkPermission({ force: true });
      if (status.granted) {
        // the user granted permission
        
        console.log("chequemo familia")
        return true;
      }
      return false;
    } catch(e) {
      console.log("erro: ", e);
      return false; // adicionado para tratar o erro e retornar um valor booleano
    }
  }

  async startScan(content_visibility: string) {
    console.log("bora entrar no try")
    try {
      console.log("entremo no try")
      const permission = await this.checkPermission();
      if(!permission) {
        return;
      }
      console.log("deu certo o checamento")

      await BarcodeScanner.hideBackground();
      document.querySelector('ion-content')?.classList.add('scanner-active');
      content_visibility = 'hidden';

      const result = await BarcodeScanner.startScan();

      console.log(result);
      BarcodeScanner.showBackground();

      document.querySelector('ion-content')?.classList.remove('scanner-active');

      content_visibility = '';

      if(result?.hasContent) {
        
        console.log("deu bom")

        console.log("saida do qr code: ", result.content)

        this.router.navigate([result.content])
      }
    } catch(e) {
      console.log(e);
      this.stopScan(content_visibility);
    }
  }

  async stopScan(content_visibility: string) {
    BarcodeScanner.showBackground();
    BarcodeScanner.stopScan();
    document.querySelector('ion-content')?.classList.remove('scanner-active');
    content_visibility = '';
  }
}
