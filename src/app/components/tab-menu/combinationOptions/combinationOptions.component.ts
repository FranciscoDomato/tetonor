import { Component, input, signal } from '@angular/core';
import { ViewPairsComponent } from "./viewPairs/viewPairs.component";
import { NumberPair } from '../../../interfaces/number.interfaces';

@Component({
  selector: 'combination-options',
  imports: [ViewPairsComponent],
  templateUrl: './combinationOptions.component.html',
})
export class CombinationOptionsComponent {

  number = input.required<number>();
  mostrarProductos = signal<boolean>(true);
  mostrarSumas = signal<boolean>(true);

  getFactorPairs(N: number): NumberPair[] {
    const pairs: NumberPair[] = [];

    for (let i = 1; i <= Math.sqrt(N); i++) {
      if (N % i === 0) {
        const j = N / i;
        pairs.push({
          pair: [i, j],
          discarded: false
        });
      }
    }

    return pairs;
  }

  getSumPairs(N: number): NumberPair[] {
    const pairs: NumberPair[] = [];

    for (let i = 1; i <= Math.floor(N / 2); i++) {
      const j = N - i;
      pairs.push({
        pair: [i, j],
        discarded: false
      });
    }

    return pairs;
  }
}
