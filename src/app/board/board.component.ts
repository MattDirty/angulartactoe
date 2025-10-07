import { Component, output, signal } from "@angular/core";
import { SquareComponent } from "../square/square.component";
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-board',
  templateUrl: "board.component.html",
  styleUrl: 'board.component.scss',
  imports: [SquareComponent]
})

export class BoardComponent {
  constructor(private title: Title) {
    this.title.setTitle(`Tic Tac Toe - Player ${this.currentPlayer}'s turn`);
  }
  gameGrid: ('X' | 'O' | '')[][] = [
    ['', '', ''],
    ['', '', ''],
    ['', '', '']
  ];
  currentPlayer: ('X' | 'O') =  'X';
  newPlayerTurn = output<'X' | 'O'>();
  winner = '';
  isOver = signal(false);


  checkGameOver() {
    this.isOver.update(() => true);
    // Check rows and columns
    for (let i = 0; i < 3; i++) {
      if (this.gameGrid[i][0] && this.gameGrid[i][0] === this.gameGrid[i][1] && this.gameGrid[i][1] === this.gameGrid[i][2]) {
        this.winner = this.gameGrid[i][0];
        return;
      }
      if (this.gameGrid[0][i] && this.gameGrid[0][i] === this.gameGrid[1][i] && this.gameGrid[1][i] === this.gameGrid[2][i]) {
        this.winner = this.gameGrid[0][i];
        return;
      }
    }
    // Check diagonals
    if (this.gameGrid[0][0] && this.gameGrid[0][0] === this.gameGrid[1][1] && this.gameGrid[1][1] === this.gameGrid[2][2]) {
      this.winner = this.gameGrid[0][0];
      return;
    }
    if (this.gameGrid[0][2] && this.gameGrid[0][2] === this.gameGrid[1][1] && this.gameGrid[1][1] === this.gameGrid[2][0]) {
      this.winner = this.gameGrid[0][2]
      return;
    }
    // Check for draw
    if (this.gameGrid.flat().every(cell => cell)) {
      return;
    }
    this.isOver.update(() => false);
  }

  changePlayersTurn(newPlayer: 'X' | 'O') {
    this.currentPlayer = newPlayer;
    this.newPlayerTurn.emit(this.currentPlayer);
    this.title.setTitle(`Tic Tac Toe - Player ${this.currentPlayer}'s turn`);
  }

  resetGame() {
    this.gameGrid = [
      ['', '', ''],
      ['', '', ''],
      ['', '', '']
    ];
    this.changePlayersTurn('X');
    this.winner = '';
    this.isOver.update(() => false);
  }


  handleClick(row: number, col: number) {
    if (this.gameGrid[row][col] !== '' || this.isOver())
      return

    this.gameGrid[row][col] = this.currentPlayer;
    this.changePlayersTurn(this.currentPlayer === 'X' ? 'O' : 'X');
    this.checkGameOver();
  }
}