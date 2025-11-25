import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Signal } from './signal/signal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Signal],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('TrafficComponent');
  currentColor: string = 'red';

  // Receive emitted color from child
  changeLight(newColor: string) {
    this.currentColor = newColor;
  }
}
