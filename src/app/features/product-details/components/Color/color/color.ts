import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Input, Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-color',
  imports: [CommonModule],
  templateUrl: './color.html',
  styleUrl: './color.css',
})
export class Color {
  @Input() selectedColor: string = '';
  @Output() colorSelected = new EventEmitter<string>();
  colors = ['#D3AF37', '#d1d5db', '#f8b996'];

  selectColor(color: string) {
    this.selectedColor = color;
    this.colorSelected.emit(color);
  }

}
