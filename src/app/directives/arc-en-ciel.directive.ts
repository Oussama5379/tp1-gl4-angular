import { Directive, Host, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: 'input[appArcEnCiel]',
  standalone: true
})
export class ArcEnCielDirective {

  constructor() { }

  @HostBinding('style.color')
  color: string = 'white';

  @HostBinding('style.border-color')
  borderColor: string = 'black';

  private getRandomColor(): string {
  return '#' + Math.floor(Math.random() * 0x1000000)
    .toString(16)
    .padStart(6, '0');
  }

  @HostListener('keyup')     
   onKeyup() {
    const newColor = this.getRandomColor();
    this.color = newColor;
    this.borderColor = newColor;
  } 
}
