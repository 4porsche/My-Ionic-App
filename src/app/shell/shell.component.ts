import { Component } from '@angular/core';
import {
  IonApp, IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle,
  IonContent, IonList, IonItem, IonLabel, IonIcon, IonMenuToggle, IonRouterOutlet
} from '@ionic/angular/standalone';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { addIcons } from 'ionicons';
import { homeOutline, compassOutline, personCircleOutline, settingsOutline } from 'ionicons/icons';

@Component({
  standalone: true,
  selector: 'app-shell',
  template: `<ion-app>
    <!-- SplitPane: tablet trở lên dock menu; mobile sẽ overlay -->
    <ion-split-pane when="(min-width: 768px)" contentId="main">

      <!-- MENU TRÁI -->
      <ion-menu contentId="main" side="start" type="overlay">
        <ion-header>
          <ion-toolbar>
            <ion-title>Menu</ion-title>
          </ion-toolbar>
        </ion-header>

        <ion-content>
          <!-- autoHide=false: khi dock, item không tự ẩn menu -->
          <ion-menu-toggle auto-hide="false">
            <ion-list lines="full">
              <ion-item button routerLink="/tabs/home" routerDirection="root" routerLinkActive="ion-activated">
                <ion-icon name="home-outline" slot="start"></ion-icon>
                <ion-label>Home</ion-label>
              </ion-item>

              <ion-item button routerLink="/tabs/explore" routerDirection="root" routerLinkActive="ion-activated">
                <ion-icon name="compass-outline" slot="start"></ion-icon>
                <ion-label>Explore</ion-label>
              </ion-item>

              <ion-item button routerLink="/tabs/profile" routerDirection="root" routerLinkActive="ion-activated">
                <ion-icon name="person-circle-outline" slot="start"></ion-icon>
                <ion-label>Profile</ion-label>
              </ion-item>

              <ion-item button routerLink="/settings" routerDirection="root" routerLinkActive="ion-activated">
                <ion-icon name="settings-outline" slot="start"></ion-icon>
                <ion-label>Settings</ion-label>
              </ion-item>
            </ion-list>
          </ion-menu-toggle>
        </ion-content>
      </ion-menu>

      <!-- VÙNG NỘI DUNG CHÍNH (RouterOutlet gắn id "main") -->
      <ion-router-outlet id="main"></ion-router-outlet>
    </ion-split-pane>
  </ion-app>
  `,
  imports: [
    IonApp, IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle,
    IonContent, IonList, IonItem, IonLabel, IonIcon, IonMenuToggle, IonRouterOutlet,
    RouterOutlet, RouterLink, RouterLinkActive
  ]
})
export class ShellComponent {
  constructor() {
    addIcons({ homeOutline, compassOutline, personCircleOutline, settingsOutline });
  }
}
