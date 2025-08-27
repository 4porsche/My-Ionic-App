import { Injectable, signal } from '@angular/core';

type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  theme = signal<Theme>(this.getInitial());

  private getInitial(): Theme {
    const saved = localStorage.getItem('theme') as Theme | null;
    return saved ?? 'light';
  }

  applyTheme(t: Theme) {
    this.theme.set(t);
    const root = document.documentElement;
    root.setAttribute('data-theme', t);

    localStorage.setItem('theme', t);
  }

  toggle() {
    const next = this.theme() === 'light' ? 'dark' : 'light';
    this.applyTheme(next);
  }
}
