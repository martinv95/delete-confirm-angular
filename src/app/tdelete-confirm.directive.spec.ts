import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { TDeleteConfirmDirective } from './tdelete-confirm.directive';

@ Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `<button terreDeleteConfirm (delete)="onDelete()"></button>`
})
class TestHostComponent {
  deleted = false;
  onDelete() { this.deleted = true; }
}

describe('TDeleteConfirmDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TestHostComponent, TDeleteConfirmDirective]
    });
    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  it('should create an instance', () => {
    const directiveEl = fixture.debugElement.query(By.directive(TDeleteConfirmDirective));
    expect(directiveEl).toBeTruthy();
  });

  it('should emit delete after three clicks', () => {
    const button = fixture.debugElement.query(By.css('button')).nativeElement;
    button.click();
    fixture.detectChanges();
    button.click();
    fixture.detectChanges();
    button.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.deleted).toBeTrue();
  });
});
