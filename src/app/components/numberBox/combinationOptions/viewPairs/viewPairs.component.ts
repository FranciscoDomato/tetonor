import { Component, input, signal } from '@angular/core';
import { NumberPair } from '../../../../interfaces/number.interfaces';

@Component({
  selector: 'view-pairs',
  imports: [],
  templateUrl: './viewPairs.component.html',
})
export class ViewPairsComponent {

  mostrarElementos = signal<boolean>(true);
  targetNumber = input<number>(0);
  title = input<string>('');
  removeElements = input<string>('');
  recoverItems = input<string>('');

  pairs = input<NumberPair[]>([]);

  removeItem(pair: NumberPair) {
    console.log(pair)
  }
}
