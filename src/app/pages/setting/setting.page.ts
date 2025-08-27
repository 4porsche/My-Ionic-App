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
  selector: 'app-settings',
  imports: [IonContent, IonItem, IonLabel, IonToggle, IonHeader, IonToolbar, IonTitle, IonSegment, IonSegmentButton, IonIcon, IonButtons, IonButton, HeaderComponent, FooterComponent],
  templateUrl: `setting.page.html`
})
export class SettingsPage {
  constructor() {
    addIcons({ homeOutline, compassOutline, settingsOutline, moonOutline, sunnyOutline });
  }
  themeService = inject(ThemeService);

  isDark = computed(() => this.themeService.theme() === 'dark');
  toggleDark(ev: CustomEvent) {
    if (ev.detail.checked) {
      this.themeService.applyTheme('dark');
    } else {
      this.themeService.applyTheme('light');
    }
  }
}
