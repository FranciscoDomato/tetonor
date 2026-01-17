import { Component, input } from '@angular/core';
import { OptionsModalComponent } from "../optionsModal/optionsModal.component";
import { CombinationOptionsComponent } from "../combinationOptions/combinationOptions.component";

@Component({
  selector: 'number-box',
  imports: [OptionsModalComponent, CombinationOptionsComponent],
  templateUrl: './numberBox.component.html',
})
export class NumberBoxComponent {

  num = input.required<number>();

}
