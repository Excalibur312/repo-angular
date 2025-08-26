import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotDefteri } from './not-defteri';

describe('NotDefteri', () => {
  let component: NotDefteri;
  let fixture: ComponentFixture<NotDefteri>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotDefteri]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotDefteri);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
