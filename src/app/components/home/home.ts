import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  name = 'Breno';
  booleano = false;
  botao() {
    if (this.booleano === false) {
      this.booleano = true;
    } else {
      this.booleano = false;
    }
  }
}
