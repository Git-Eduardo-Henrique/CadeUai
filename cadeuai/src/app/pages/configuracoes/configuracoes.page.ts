import { Component } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { Platform } from '@ionic/angular';

import { LocalNotifications } from '@capacitor/local-notifications';

@Component({
  selector: 'app-configuracoes',
  templateUrl: './configuracoes.page.html',
  styleUrls: ['./configuracoes.page.scss'],
})
export class ConfiguracoesPage {

  constructor(
    public toastController: ToastController,
    private platform: Platform
  ) {}

  change(event: any){ // verifica o toggle das notificacoes
    // se ativado ele irá mostra o toast e enviará uma notificação
    if (event.detail.checked){
      this.presentToast()
      this.Notificacao()
    }
  }

  async presentToast() {
    // cria o toast (mensagem que aparece na parte de baixo)
    const toast = await this.toastController.create({
      message: 'Notificações ativadas!',
      duration: 1000
    });
    toast.present();
  }

  async Notificacao() {
    // faz uma notificação ser enviada para o app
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
