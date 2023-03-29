import { Injectable } from '@angular/core';

import { Router } from '@angular/router';
import { BarcodeScanner } from '@capacitor-community/barcode-scanner';

@Injectable({
  providedIn: 'root'
})
export class CameraService {

  constructor(
    private router: Router
  ) { }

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

  async startScan( content_visibility ) {
    try {
      const permission = await this.checkPermission();
      if(!permission) {
        return;
      }
      await BarcodeScanner.hideBackground();
      document.querySelector('body').classList.add('scanner-active');
      content_visibility = 'hidden';
      const result = await BarcodeScanner.startScan();
      console.log(result);

      BarcodeScanner.showBackground();
      document.querySelector('body').classList.remove('scanner-active');
      content_visibility = '';

      if(result?.hasContent) {
        console.log("saida do qr code: ", result.content)
        this.router.navigate([result.content])
      }
    } catch(e) {
      console.log(e);
      this.stopScan(content_visibility);
    }
  }

  stopScan(content_visibility) {
    BarcodeScanner.showBackground();
    BarcodeScanner.stopScan();
    document.querySelector('body').classList.remove('scanner-active');
    content_visibility = '';
  }
}
