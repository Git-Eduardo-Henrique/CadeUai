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

  constructor() {}

  ngOnInit() {
  }
  async toggleNotifications() {
    if (this.valorcheck) {
      // Crie uma nova notificação
      await LocalNotifications.schedule({
        notifications: [
          {
            title: 'Promoção em Americanas (SerraSul Shopping)',
            body: 'God of War Ragnarok de R$250 por R200',
            id: 1,
            schedule: { at: new Date(Date.now()) },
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
