import { Component, effect, input, model, signal } from '@angular/core';
import { NumberPair } from '../../../../interfaces/number.interfaces';
import { NumberPairSortPipe } from '../../../../pipes/number-pair-sort.pipe';

@Component({
  selector: 'view-pairs',
  imports: [NumberPairSortPipe],
  templateUrl: './viewPairs.component.html',
})
export class ViewPairsComponent {

  mostrarElementos = signal<boolean>(true);
  targetNumber = input<number>(0);
  title = input<string>('Pares');
  removeElements = input<string>('Quitar elementos');
  recoverItems = input<string>('Mostrar elementos');
  simbol = input<string>('+');

  pairs = input.required<NumberPair[]>();
  internalPairs = signal<NumberPair[]>([]);

  constructor() {
    effect(() => {
      const newPairs = this.pairs();
      this.internalPairs.set(newPairs.map(pair => ({ ...pair })));
    });
  }

  removeItem(i: number) {
    console.log(this.pairs())
    this.internalPairs.update(current => {
      const newStrip = [...current];
      newStrip[i].discarded = !current[i].discarded;
      return newStrip;
    });
  }
}
