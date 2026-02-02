import { Component } from '@angular/core';

@Component({
  selector: 'app-event-binding',
  standalone: true,
  templateUrl: './event-binding.html'
})
export class EventBinding {
  contador = 0;

  sumar() {
    this.contador++;
  }

  restar() {
    this.contador--;
  }
}

