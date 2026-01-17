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
