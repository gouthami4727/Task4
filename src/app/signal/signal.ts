import { NgClass } from '@angular/common';
import { Component ,Input,Output,EventEmitter} from '@angular/core';

@Component({
  selector: 'app-signal',
  standalone:true,
  imports: [NgClass],
  templateUrl: './signal.html',
  styleUrls: ['./signal.scss'],
})
export class Signal {
 @Input() color: string = '';
  @Output() colorChange = new EventEmitter<string>();

  private lights = ['red', 'yellow', 'green'];
  private index = 0;
  private timer: any;

  constructor() {
    this.autoChange();
  }

  // Automatic changing every 4 seconds
  autoChange() {
    this.timer = setInterval(() => {
      this.nextLight();
    }, 5000);
  }

  //Manual button to change light
  nextLight() {
    this.index = (this.index + 1) % this.lights.length;
    this.colorChange.emit(this.lights[this.index]);
  }
}
