import { Component, model, signal } from '@angular/core';

@Component({
  selector: 'bottom-list',
  imports: [],
  templateUrl: './bottomList.component.html',
})
export class BottomListComponent {

  strip = model<(number | null)[]>([]);
  usados = signal<boolean[]>([]);

  updateValue(index: number, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.strip.update(strip => {
      const newStrip = [...strip];
      newStrip[index] = value === '' ? null : +value;
      return newStrip;
    });
  }

  toggleTachado(index: number): void {
    this.usados.update(t => {
      const nuevos = [...t];
      nuevos[index] = !nuevos[index];
      return nuevos;
    });
  }
}
