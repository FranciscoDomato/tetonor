import { Component, model, signal } from '@angular/core';
import { BottomNumber } from '../../interfaces/number.interfaces';

@Component({
  selector: 'bottom-list',
  imports: [],
  templateUrl: './bottomList.component.html',
})
export class BottomListComponent {

  inputStrip = model.required<(number | null)[]>();
  strip = signal<BottomNumber[]>([]);

  ngOnInit(){
    this.strip.set(
      this.inputStrip().map( val => {
        return {
          value: val,
          used: false,
          fixed: val != null
        }
      })
    );
  }

  updateValue(index: number, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.strip.update(strip => {
      const newStrip = [...strip];
      newStrip[index].value = value === '' ? null : +value;
      return newStrip;
    });
  }

  valueUsed(index: number, event: MouseEvent): void {
    event.preventDefault()
    this.strip.update(strip => {
      const news = [...strip];
      news[index].used = !news[index].used;
      return news;
    });
  }
}
