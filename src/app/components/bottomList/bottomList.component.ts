import { Component, input } from '@angular/core';

@Component({
  selector: 'bottom-list',
  imports: [],
  templateUrl: './bottomList.component.html',
})
export class BottomListComponent {

  strip = input.required<(number | null)[]>();

}
