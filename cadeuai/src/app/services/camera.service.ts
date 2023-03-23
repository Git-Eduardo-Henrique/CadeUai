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
    // check or request permission
    const status = await BarcodeScanner.checkPermission({ force: true });
    
    if (status.granted) {
      // the user granted permission
      return true;
    }
    
    return false;
  }
    // inicio do scan 
    async startScan() {
        // Check camera permission
        await BarcodeScanner.checkPermission({ force: true });
          
        // make background of WebView transparent
        BarcodeScanner.hideBackground();
          
        const ionContent = document.querySelector('ion-content');
        if (ionContent) {
          ionContent.classList.remove('scanner-active');
        }
          
        const result = await BarcodeScanner.startScan(); // start scanning and wait for a result
          
        // if conteudo
        if (result.hasContent) {
          console.log(result.content); // log the raw scanned content
          this.router.navigate([result.content]); 
        }
  }

  async stopScan() {
    BarcodeScanner.showBackground();
    BarcodeScanner.stopScan();
    const ionContent = document.querySelector('ion-content');

    if (ionContent) {
      ionContent.classList.remove('scanner-active');
    }
  }
}
