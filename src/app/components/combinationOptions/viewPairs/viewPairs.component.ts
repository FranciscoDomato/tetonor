import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'view-pairs',
  imports: [],
  templateUrl: './viewPairs.component.html',
})
export class ViewPairsComponent {

  mostrarElementos = signal<boolean>(true);
  targetNumber = input<number>(0);
  pairs = input<[number, number][]>([]);
  title = input<string>('');
  removeElements = input<string>('');
  recoverItems = input<string>('');

}
