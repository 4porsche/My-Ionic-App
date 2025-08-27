import { Component } from '@angular/core';
import {
  IonApp,
  IonRouterOutlet,
} from '@ionic/angular/standalone';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [
    IonApp, IonRouterOutlet,
  ],
  templateUrl: `app.component.html`
})
export class AppComponent {
  constructor() {}

}
