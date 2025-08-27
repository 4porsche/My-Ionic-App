import { Component, Input, inject } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon,
  IonSegment, IonSegmentButton, IonMenu, IonContent, IonMenuButton
} from '@ionic/angular/standalone';

import { ThemeService } from "../../../theme/theme.service";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon,
    IonSegment, IonSegmentButton, IonMenu, IonContent, IonMenuButton
  ],
  template: `
    <ion-menu contentId="main-content">
      <ion-header>
        <ion-toolbar>
          <ion-title>Menu Content</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">This is the menu content.</ion-content>
    </ion-menu>
    <ion-header id="main-content">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button></ion-menu-button>
        </ion-buttons>
        <ion-title>{{ title }}</ion-title>

<!--        <ion-segment [value]="theme.theme()" (ionChange)="onSegmentChange($event)">-->
<!--          <ion-segment-button value="light">-->
<!--            <ion-icon name="sunny-outline"></ion-icon>-->
<!--          </ion-segment-button>-->
<!--          <ion-segment-button value="dark">-->
<!--            <ion-icon name="moon-outline"></ion-icon>-->
<!--          </ion-segment-button>-->
<!--        </ion-segment>-->



        <ion-buttons slot="end">
          <ion-button (click)="theme.toggle()"
                      [title]="theme.theme() === 'dark' ? 'Switch to light' : 'Switch to dark'">
            <ion-icon [name]="theme.theme() === 'dark' ? 'sunny-outline' : 'moon-outline'"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
  `,
})
export class HeaderComponent {
  @Input() title = '';
  theme = inject(ThemeService);

  // onSegmentChange(ev: CustomEvent) {
  //   const val = (ev.detail as any)?.value ?? (ev as any).value;
  //   if (val === 'light' || val === 'dark') {
  //     this.theme.applyTheme(val);
  //   }
  // }


}
