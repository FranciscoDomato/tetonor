import { Component, input, signal } from '@angular/core';
import { ViewPairsComponent } from "./viewPairs/viewPairs.component";

@Component({
  selector: 'combination-options',
  imports: [ViewPairsComponent],
  templateUrl: './combinationOptions.component.html',
})
export class CombinationOptionsComponent {

  number = input.required<number>();
  mostrarProductos = signal<boolean>(true);
  mostrarSumas = signal<boolean>(true);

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
