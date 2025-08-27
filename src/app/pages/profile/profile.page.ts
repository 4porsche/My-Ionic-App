import {Component, computed, effect, inject} from '@angular/core';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader, IonIcon,
  IonItem,
  IonLabel,
  IonSegment, IonSegmentButton,
  IonTitle,
  IonToggle,
  IonToolbar
} from '@ionic/angular/standalone';
import { ThemeService } from "../../../theme/theme.service";
import {addIcons} from "ionicons";
import {compassOutline, homeOutline, moonOutline, settingsOutline, sunnyOutline} from "ionicons/icons";
import {HeaderComponent} from "../../shared/header/header.component";
import {FooterComponent} from "../../shared/footer/footer.component";

@Component({
  standalone: true,
  selector: 'app-profile',
  imports: [IonContent, IonItem, IonLabel, IonToggle, IonHeader, IonToolbar, IonTitle, IonSegment, IonSegmentButton, IonIcon, IonButtons, IonButton, HeaderComponent, FooterComponent],
  templateUrl: `profile.page.html`
})
export class ProfilePage {
  constructor() {
  }
}
