/* This is a component I'm no longer going to use.
  It's an outdated feature from previous versions,
  but I'm not deleting it in case I want to bring
  it back sometime.*/

import { Component, signal } from '@angular/core';

@Component({
  selector: 'options-modal',
  imports: [],
  templateUrl: './optionsModal.component.html',
})
export class OptionsModalComponent {

  isOpen = signal(false);

  open() {
    this.isOpen.set(true);
  }

  close() {
    this.isOpen.set(false);
  }
}
