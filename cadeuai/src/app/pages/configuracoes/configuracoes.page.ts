import { Component, OnInit } from '@angular/core';

import { LocalNotifications, NotificationChannel } from '@capacitor/local-notifications';


@Component({
  selector: 'app-configuracoes',
  templateUrl: './configuracoes.page.html',
  styleUrls: ['./configuracoes.page.scss'],
})
export class ConfiguracoesPage implements OnInit {
  isNotificationBlocked: boolean = false;

  constructor() {}

  ngOnInit() {
  }
}
