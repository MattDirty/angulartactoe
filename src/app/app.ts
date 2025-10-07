import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BoardComponent } from "./board/board.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BoardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  currentPlayer = signal<'X' | 'O'>('X');

  onNewPlayerTurn(player: 'X' | 'O') {
    this.currentPlayer.set(player);
  }
}
