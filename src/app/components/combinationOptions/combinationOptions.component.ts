import { Component, input } from '@angular/core';
import { Onclick } from '../../../../../03-gifs-app/src/app/gifs/interfaces/giphy.interfaces';

@Component({
  selector: 'combination-options',
  imports: [],
  templateUrl: './combinationOptions.component.html',
})
export class CombinationOptionsComponent {

  number = input.required<number>();

  getFactorPairs(N: number): [number, number][] {
    const pairs: [number, number][] = [];

    for (let i = 1; i <= Math.sqrt(N); i++) {
      if (N % i === 0) {
        const j = N / i;
        pairs.push([i, j]);
      }
    }

    return pairs;
  }

  getSumPairs(N: number): [number, number][] {
    const pairs: [number, number][] = [];

    for (let i = 1; i <= Math.floor(N / 2); i++) {
      const j = N - i;
      pairs.push([i, j]);
    }

    return pairs;
  }
}
