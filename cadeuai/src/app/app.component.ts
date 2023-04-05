import { Component } from '@angular/core';
import { Platform } from '@ionic/angular';

import { LocalNotifications } from '@capacitor/local-notifications';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {

  constructor(
    private platform: Platform) {
    
    // envia uma notificação
    this.initializeApp();
  }

  async initializeApp() {
    this.platform.ready().then(() => {
      // Enviar notificação local imediatamente após iniciar o aplicativo
      LocalNotifications.schedule({
        notifications: [
          {
            title: 'Promoção em Americanas (SerraSul Shopping)',
            body: 'God of War Ragnarok por R$200!!',
            id: 1,
            schedule: { at: new Date(Date.now() + 1000) },
            sound: null,
            attachments: null,
            actionTypeId: '',
            extra: null,
          },
        ],
      });
    });
  }
}

