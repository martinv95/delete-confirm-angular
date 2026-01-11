import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { TDeleteConfirmDirective } from './tdelete-confirm.directive';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let component: AppComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent, TDeleteConfirmDirective]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should call alertDialog when delete event emitted from button with directive', () => {
    spyOn(component, 'alertDialog');
    const button = fixture.debugElement.query(By.css('button[terreDeleteConfirm]')).nativeElement;

    // simulate the three clicks needed to trigger the "delete" output
    button.click();
    fixture.detectChanges();
    button.click();
    fixture.detectChanges();
    button.click();
    fixture.detectChanges();

    expect(component.alertDialog).toHaveBeenCalled();
  });
});
