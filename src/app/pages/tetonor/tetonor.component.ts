import { Component, signal } from '@angular/core';
import { NumberBoxComponent } from "../../components/numberBox/numberBox.component";
import { BottomListComponent } from "../../components/bottomList/bottomList.component";
import { CombinationOptionsComponent } from "../../components/numberBox/combinationOptions/combinationOptions.component";

@Component({
  selector: 'app-tetonor',
  imports: [NumberBoxComponent, BottomListComponent, CombinationOptionsComponent],
  templateUrl: './tetonor.component.html',
})
export class TetonorComponent {

  gridNumbers: number[] = [
    60, 23, 13, 6,
    12, 112, 17, 48,
    22, 18, 105, 30,
    26, 7, 19, 9
  ];

  bottomStrip: (number | null)[] = [
    null, null, 2, 3, 3, 3, null, 6, null, 8, 12, 14, null, 16, null, 21
  ];

  forCalculateCombinations = signal<number>(0);
}
