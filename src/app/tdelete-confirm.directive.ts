import {
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Output,
  Renderer2
} from '@angular/core';

@Directive({
  selector: '[terreDeleteConfirm]',
  standalone: false,
})
export class TDeleteConfirmDirective {
  @Output()
  public delete = new EventEmitter<void>();

  private clickCount: number = 0;

  private trashIcon = 'url(/assets/delete.svg)';

  constructor(private element: ElementRef, private renderer: Renderer2) {
    this.defaultSettings();
  }

  private defaultSettings() {
    this.highlight('#e48a8a');
    this.setBackgroundWithTreshIcon();
    this.renderer.setStyle(this.element.nativeElement, 'border-radius', '3px');
    this.renderer.setStyle(this.element.nativeElement, 'margin', '5px');
    this.renderer.setStyle(this.element.nativeElement, 'border', '0');
    this.renderer.setStyle(this.element.nativeElement, 'height', '40px');
    this.renderer.setStyle(this.element.nativeElement, 'width', '40px');
    this.renderer.setStyle(this.element.nativeElement, 'background-image', this.trashIcon);
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight('#e02f2f');
    this.renderer.setStyle(this.element.nativeElement, 'background-image', this.trashIcon);
    this.setBackgroundWithTreshIcon();
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('#e48a8a');
    this.setBackgroundWithTreshIcon();
    this.renderer.setStyle(this.element.nativeElement, 'width', '40px');
    this.renderer.setProperty(this.element.nativeElement, 'innerText', '');
    this.renderer.setStyle(this.element.nativeElement, 'background-image', this.trashIcon);
    this.clickCount = 0;
  }

  @HostListener('click')
  onClick() {
    if (this.clickCount == 0) {
      this.renderer.setProperty(this.element.nativeElement, 'innerText', 'DELETE?');
      this.renderer.setStyle(this.element.nativeElement, 'width', '80px');
      this.renderer.removeStyle(this.element.nativeElement, 'background-image');
      this.clickCount++;
    } else if (this.clickCount == 1) {
      this.renderer.setProperty(this.element.nativeElement, 'innerText', 'Really?');
      this.clickCount++;
    } else {
      this.renderer.setStyle(this.element.nativeElement, 'width', '40px');
      this.setBackgroundWithTreshIcon();
      this.renderer.setProperty(this.element.nativeElement, 'innerText', '');
      this.delete.emit();
    }
  }

  private highlight(color: string) {
    this.renderer.setStyle(this.element.nativeElement, 'background', color);
  }

  private setBackgroundWithTreshIcon() {
    this.renderer.setStyle(this.element.nativeElement, 'background-size', '20px 24px');
    this.renderer.setStyle(this.element.nativeElement, 'background-repeat', 'no-repeat');
    this.renderer.setStyle(this.element.nativeElement, 'background-position', 'center');
  }

}
