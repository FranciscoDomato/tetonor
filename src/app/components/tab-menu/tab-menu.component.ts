import { Component } from '@angular/core';
import { CombinationOptionsComponent } from "../combinationOptions/combinationOptions.component";
import { NotepadComponent } from "./notepad/notepad.component";
import { TabMenuCalculatorComponent } from "./calculator/calculator.component";

@Component({
  selector: 'tab-menu',
  imports: [CombinationOptionsComponent, NotepadComponent, TabMenuCalculatorComponent],
  templateUrl: './tab-menu.component.html',
})
export class TabMenuComponent { }
