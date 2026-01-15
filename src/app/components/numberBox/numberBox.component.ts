import { Component, input } from '@angular/core';

@Component({
  selector: 'number-box',
  imports: [],
  templateUrl: './numberBox.component.html',
})
export class NumberBoxComponent {

  num = input.required<number>();

}
