import {
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Output
} from '@angular/core';

@Directive({
  selector: '[terreDeleteConfirm]',
})
export class TDeleteConfirmDirective {
  @Output()
  public delete = new EventEmitter<void>();

  private clickCount: number = 0;

  private trashIcon = 'url(/assets/delete.svg)';

  constructor(private element: ElementRef) {
    this.defaultSettings();
  }

  private defaultSettings() {
    this.highlight('#e48a8a');
    console.warn(this.element.nativeElement.style.confirm);
    this.setBackground();
    this.element.nativeElement.style['border-radius'] = '3px';
    this.element.nativeElement.style.margin = '5px';
    this.element.nativeElement.style.border = 0;
    this.element.nativeElement.style.height = '40px';
    this.element.nativeElement.style.width = '40px';
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight('#e02f2f');
    this.element.nativeElement.style.innerText = 'Realy?';
    this.setBackground();
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('#e48a8a');
    this.setBackground();
    this.element.nativeElement.style.width = '40px';
    this.element.nativeElement.style['background-image'] = this.trashIcon;
    this.element.nativeElement.innerText = '';
    this.clickCount = 0;
  }

  @HostListener('click', ['$event.target'])
  onClick() {
    if (this.clickCount == 0) {
      this.element.nativeElement.innerText = 'DELETE?';
      this.element.nativeElement.style.width = '80px';
      this.element.nativeElement.style['background-image'] = '';
      this.clickCount++;
    } else if (this.clickCount == 1) {
      this.element.nativeElement.innerText = 'Realy?';
      this.clickCount++;
    } else {
      this.element.nativeElement.style.width = '40px';
      this.element.nativeElement.style['background-image'] = this.trashIcon;
      this.element.nativeElement.innerText = '';
      this.delete.emit();
    }
  }

  private highlight(color: string) {
    this.element.nativeElement.style.background = color;
  }

  private setBackground() {
    this.element.nativeElement.style['background-image'] = this.trashIcon;
    this.element.nativeElement.style['background-size'] = '20px 24px';
    this.element.nativeElement.style['background-repeat'] = 'no-repeat';
    this.element.nativeElement.style['background-position'] = 'center';
  }
}
