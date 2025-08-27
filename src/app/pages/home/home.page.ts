import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonText,
  IonList, IonAvatar, IonBadge, IonSearchbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonFooter
} from '@ionic/angular/standalone';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { FormsModule } from '@angular/forms';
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
  selector: 'app-home',
  templateUrl: './home.page.html',
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule,
    IonContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonText,
    IonList, IonAvatar, IonBadge, IonSearchbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, HeaderComponent, FooterComponent, IonFooter
  ]
})
export class HomePage {
  form: FormGroup;
  isEdit = false;
  editingId: number | null = null;

  items = signal<Product[]>([
    { id: 1, name: 'Item 01', desc: 'Description', price: 39, image: 'assets/demo/example.jpg' },
    { id: 2, name: 'Item 02', desc: 'Description', price: 199, image: 'assets/demo/example.jpg' },
    { id: 3, name: 'Item 03', desc: 'Description', price: 79, image: 'assets/demo/example.jpg' },
    { id: 4, name: 'Item 04', desc: 'Description', price: 59, image: 'assets/demo/example.jpg' },
    { id: 5, name: 'Item 05', desc: 'Description', price: 25, image: 'assets/demo/example.jpg' },
    { id: 6, name: 'Item 06', desc: 'Description', price: 19, image: 'assets/demo/example.jpg' },
    { id: 7, name: 'Item 07', desc: 'Description', price: 36, image: 'assets/demo/example.jpg' },
    { id: 8, name: 'Item 08', desc: 'Description', price: 18, image: 'assets/demo/example.jpg' },
    { id: 9, name: 'Item 09', desc: 'Description', price: 15, image: 'assets/demo/example.jpg' },
    { id: 10, name: 'Item 10', desc: 'Description', price: 99, image: 'assets/demo/example.jpg' },
  ]);

  q = signal<string>(''); // search query
  filtered = computed(() => {
    const term = this.q().trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(p =>
      p.name.toLowerCase().includes(term) || (p.desc?.toLowerCase().includes(term))
    );
  });

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      desc: ['', [Validators.maxLength(400)]],
      price: [0, [Validators.required, Validators.min(0)]],
      image: ['', [Validators.pattern(/^(https?:\/\/|data:image\/)/i)]],
    });
  }

  c(name: string) { return this.form.get(name)!; }
  showErr(name: string, err: string) {
    const c = this.c(name); return c.touched && c.hasError(err);
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.value as Omit<Product, 'id'>;

    if (this.isEdit && this.editingId != null) {
      this.items.update(list => list.map(it => it.id === this.editingId ? { ...it, ...v } : it));
    } else {
      const nextId = Math.max(0, ...this.items().map(i => i.id)) + 1;
      this.items.update(list => [{ id: nextId, ...v }, ...list]);
    }

    this.resetForm();
  }

  edit(p: Product) {
    this.isEdit = true;
    this.editingId = p.id;
    this.form.reset({
      name: p.name,
      desc: p.desc,
      price: p.price,
      image: p.image ?? ''
    });
  }

  remove(p: Product) {
    this.items.update(list => list.filter(x => x.id !== p.id));
    if (this.editingId === p.id) this.resetForm();
  }

  resetForm() {
    this.isEdit = false;
    this.editingId = null;
    this.form.reset({ name: '', desc: '', price: 0, image: '' });
    this.form.markAsPristine();
  }

  trackById = (_: number, item: Product) => item.id;

}
