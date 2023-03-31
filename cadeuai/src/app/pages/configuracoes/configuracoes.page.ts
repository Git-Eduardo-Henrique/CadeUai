import { Component, OnInit } from '@angular/core';
import { Platform } from '@ionic/angular';

import { LocalNotifications } from '@capacitor/local-notifications';

@Component({
  selector: 'app-configuracoes',
  templateUrl: './configuracoes.page.html',
  styleUrls: ['./configuracoes.page.scss'],
})
export class ConfiguracoesPage implements OnInit {
  valorcheck = true

  constructor(private platform: Platform) {}

  ngOnInit() {
  }
  async toggleNotifications() {
    if (this.valorcheck) {
      // Crie uma nova notificação
      await LocalNotifications.schedule({
        notifications: [
          {
            title: 'Minha notificação',
            body: 'Esta é a minha primeira notificação',
            id: 1,
            schedule: { at: new Date(Date.now() + 1000 * 5) },
            sound: null,
            attachments: null,
            actionTypeId: '',
            extra: null
          }
        ]
      });
      console.log("notificacoes abilitadas")
    } else {
      console.log("notificacoes desabilitadas")
    }
  }

}
