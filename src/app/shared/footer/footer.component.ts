import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  template: `
    <ion-toolbar class="[padding-bottom:var(--ion-safe-area-bottom,0px)]">
      <div class="grid grid-cols-3 place-items-center h-14 select-none" role="tablist" aria-label="Bottom navigation">
        <!-- Home -->
        <button
          class="flex flex-col items-center min-w-[72px] leading-none"
          [class]="isActive('/home') ? '[color:var(--ion-color-primary)]' : ''"
          [routerLink]="['/home']"
          routerDirection="root"
          aria-label="Home"
          role="tab">
          <ion-icon name="home-outline" class="text-[20px]"></ion-icon>
          <span class="text-[11px] mt-1">Home</span>
        </button>

        <!-- Explore -->
        <button
          class="flex flex-col items-center min-w-[72px] leading-none"
          [class]="isActive('/explore') ? '[color:var(--ion-color-primary)]' : ''"
          [routerLink]="['/explore']"
          routerDirection="root"
          aria-label="Explore"
          role="tab">
          <ion-icon name="compass-outline" class="text-[20px]"></ion-icon>
          <span class="text-[11px] mt-1">Explore</span>
        </button>

        <!-- Settings -->
        <button
          class="flex flex-col items-center min-w-[72px] leading-none"
          [class]="isActive('/settings') ? '[color:var(--ion-color-primary)]' : ''"
          [routerLink]="['/settings']"
          routerDirection="root"
          aria-label="Settings"
          role="tab">
          <ion-icon name="settings-outline" class="text-[20px]"></ion-icon>
          <span class="text-[11px] mt-1">Settings</span>
        </button>
      </div>
    </ion-toolbar>
  `
})
export class FooterComponent {
  private router = inject(Router);

  isActive(path: string): boolean {
    const url = this.router.url.split('?')[0].split('#')[0];
    return url === path || url.startsWith(path + '/');
  }
}
