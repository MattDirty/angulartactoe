import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-square',
  imports: [],
  templateUrl: './square.component.html',
  styleUrl: './square.component.scss',
})

export class SquareComponent {
  row = input.required<number>();
  col = input.required<number>();
  value = model.required<'X' | 'O' | ''>();
  squareClicked = output<{ row: number; col: number }>();

  clickHandler = () => {
    this.squareClicked.emit({ row: this.row(), col: this.col() });
  }
}
