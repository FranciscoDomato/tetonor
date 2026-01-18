import { Pipe, type PipeTransform } from '@angular/core';
import { NumberPair } from '../interfaces/number.interfaces';

@Pipe({
  name: 'numberPairSort',
})
export class NumberPairSortPipe implements PipeTransform {

  transform(value: NumberPair[]): NumberPair[] {
    return value.sort((a, b) => (a.discarded ? 1 : -1) - (b.discarded ? 1 : -1));
  }
}
