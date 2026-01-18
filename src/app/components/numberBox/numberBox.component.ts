import { Component, input, output } from '@angular/core';

@Component({
  selector: 'number-box',
  imports: [],
  templateUrl: './numberBox.component.html',
})
export class NumberBoxComponent {

  num = input.required<number>();

  numberClicked = output<number>()
}
