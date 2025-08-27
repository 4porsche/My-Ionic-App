import { Component } from '@angular/core';
import {
  IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel
} from '@ionic/angular/standalone';
import { RouterOutlet, RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { homeOutline, compassOutline, personCircleOutline } from 'ionicons/icons';

@Component({
  standalone: true,
  selector: 'app-tabs',
  template: `<ion-tabs>

    <!-- Thanh tab -->
    <ion-tab-bar slot="bottom">
      <ion-tab-button tab="home" [routerLink]="['/tabs/home']">
        <ion-icon name="home-outline"></ion-icon>
        <ion-label>Home</ion-label>
      </ion-tab-button>

      <ion-tab-button tab="explore" [routerLink]="['/tabs/explore']">
        <ion-icon name="compass-outline"></ion-icon>
        <ion-label>Explore</ion-label>
      </ion-tab-button>

      <ion-tab-button tab="profile" [routerLink]="['/tabs/profile']">
        <ion-icon name="person-circle-outline"></ion-icon>
        <ion-label>Profile</ion-label>
      </ion-tab-button>
    </ion-tab-bar>
  </ion-tabs>
  `,
  imports: [IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel, RouterOutlet, RouterLink]
})
export class TabsComponent {
  constructor() { addIcons({ homeOutline, compassOutline, personCircleOutline }); }
}
