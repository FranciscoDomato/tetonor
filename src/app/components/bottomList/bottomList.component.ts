import { Component, model, signal } from '@angular/core';

@Component({
  selector: 'bottom-list',
  imports: [],
  templateUrl: './bottomList.component.html',
})
export class BottomListComponent {

  strip = model.required<(number | null)[]>();
  used = signal<boolean[]>([]);
  fixed = signal<boolean[]>([]);

  ngOnInit(){
    this.fixed.set(
      this.strip().map(
        val => val !== null
      )
    );
  }

  updateValue(index: number, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.strip.update(strip => {
      const newStrip = [...strip];
      newStrip[index] = value === '' ? null : +value;
      return newStrip;
    });
  }

  valueUsed(index: number, event: MouseEvent): void {
    event.preventDefault()
    this.used.update(t => {
      const news = [...t];
      news[index] = !news[index];
      return news;
    });
  }
}
