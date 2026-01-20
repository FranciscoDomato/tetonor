import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'tab-menu-notepad',
  imports: [CommonModule, FormsModule],
  templateUrl: './notepad.component.html',
})
export class NotepadComponent {
  content = '';

  ngOnInit() {
    const savedContent = localStorage.getItem('notepad-content');
    if (savedContent) {
      this.content = savedContent;
    }
  }

  save() {
    localStorage.setItem('notepad-content', this.content);
  }

  autoSave() {
    clearTimeout((this as any).autoSaveTimeout);
    (this as any).autoSaveTimeout = setTimeout(() => {
      this.save();
    }, 3000); // Auto-guardar después de 3 segundos
  }
}
