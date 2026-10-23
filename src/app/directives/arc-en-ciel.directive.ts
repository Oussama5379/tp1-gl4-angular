import { Directive, signal } from '@angular/core';

@Directive({
  selector: 'input[appArcEnCiel]',
  host: {
    '[style.color]' : 'this.color()',
    '[style.border-color]' : 'this.borderColor()',
    '(keyup)' : 'this.onKeyup()'
  }
})
export class ArcEnCielDirective {
  color = signal('black');
  borderColor = signal('white');

  private getRandomColor(): string {
  return '#' + Math.floor(Math.random() * 0x1000000)
    .toString(16)
    .padStart(6, '0');
  }

   onKeyup() {
    const newColor = this.getRandomColor();
    this.color.set(newColor);
    this.borderColor.set(newColor);
  } 
}
