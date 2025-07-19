import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Page11 } from './page11';

describe('Page11', () => {
  let component: Page11;
  let fixture: ComponentFixture<Page11>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Page11]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Page11);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
