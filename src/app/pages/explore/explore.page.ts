import {Component, effect, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonSegment, IonSegmentButton, IonList, IonItem, IonLabel,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonAvatar, IonBadge,
  IonIcon, IonButton, IonButtons, IonHeader, IonTitle, IonToolbar, IonItemSliding, IonItemOptions, IonItemOption
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { ToastController, AlertController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  listOutline, gridOutline, heart, heartOutline,
  trashOutline, pricetagOutline, homeOutline, compassOutline, settingsOutline, moonOutline, sunnyOutline
} from 'ionicons/icons';
import {ThemeService} from "../../../theme/theme.service";
import {HeaderComponent} from "../../shared/header/header.component";
import {FooterComponent} from "../../shared/footer/footer.component";

type Product = {
  id: number;
  name: string;
  desc: string;
  price: number;
  image?: string;
  favorite?: boolean;
};

@Component({
  standalone: true,
  selector: 'app-explore',
  templateUrl: './explore.page.html',
  imports: [
    CommonModule, FormsModule,
    IonContent, IonSegment, IonSegmentButton, IonList, IonItem, IonLabel,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonAvatar, IonBadge,
    IonIcon, IonButton, IonButtons, IonHeader, IonTitle, IonToolbar, HeaderComponent, FooterComponent, IonItemSliding, IonItemOptions, IonItemOption
  ]
})
export class ExplorePage {
  view = 'cards';

  products = signal<Product[]>([
    { id: 1, name: 'Item 01', desc: 'Description', price: 39, image: '' },
    { id: 2, name: 'Item 02', desc: 'Description', price: 199, image: '' },
    { id: 3, name: 'Item 03', desc: 'Description', price: 79, image: '' },
    { id: 4, name: 'Item 04', desc: 'Description', price: 59, image: '' },
    { id: 5, name: 'Item 05', desc: 'Description', price: 25, image: '' },
    { id: 6, name: 'Item 06', desc: 'Description', price: 19, image: '' },
    { id: 7, name: 'Item 07', desc: 'Description', price: 36, image: '' },
    { id: 8, name: 'Item 08', desc: 'Description', price: 18, image: '' },
    { id: 9, name: 'Item 09', desc: 'Description', price: 15, image: '' },
    { id: 10, name: 'Item 10', desc: 'Description', price: 99, image: '' },
  ]);

  constructor(
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    public themeService: ThemeService,
  ) {
    addIcons({ listOutline, gridOutline, heart, heartOutline, trashOutline, pricetagOutline,
      homeOutline, compassOutline, settingsOutline, moonOutline, sunnyOutline});

    const saved = localStorage.getItem('favorites');
    if (saved) {
      const favIds = new Set<number>(JSON.parse(saved));
      this.products.update(list => list.map(p => ({ ...p, favorite: favIds.has(p.id) })));
    }

    effect(() => {
      this.themeService.applyTheme(this.themeService.theme());
    });
  }

  onSegmentChange() {}

  async toggleFavorite(p: Product, sliding?: any) {
    this.products.update(list =>
      list.map(x => x.id === p.id ? { ...x, favorite: !x.favorite } : x)
    );
    this.persistFavorites();

    const t = await this.toastCtrl.create({
      message: (!p.favorite ? 'Đã thêm vào yêu thích' : 'Đã bỏ yêu thích'),
      duration: 1200,
      position: 'bottom'
    });
    await t.present();

    await (sliding?.close?.() ?? sliding?.closeOpened?.() ?? Promise.resolve());
  }

  async remove(p: Product, sliding?: any) {
    const a = await this.alertCtrl.create({
      header: 'Xoá sản phẩm?',
      message: `Bạn chắc muốn xoá <b>${p.name}</b>?`,
      buttons: [
        { text: 'Huỷ', role: 'cancel' },
        {
          text: 'Xoá', role: 'destructive', handler: async () => {
            this.products.update(list => list.filter(x => x.id !== p.id));
            this.persistFavorites();
            const t = await this.toastCtrl.create({ message: 'Đã xoá', duration: 1000 });
            await t.present();
          }
        }
      ]
    });
    await a.present();
    await (sliding?.close?.() ?? sliding?.closeOpened?.() ?? Promise.resolve());
  }

  private persistFavorites() {
    const favIds = this.products().filter(p => p.favorite).map(p => p.id);
    localStorage.setItem('favorites', JSON.stringify(favIds));
  }

  trackById = (_: number, item: Product) => item.id;
}
