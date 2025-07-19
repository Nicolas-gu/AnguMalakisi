import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Page22 } from './page22';

describe('Page22', () => {
  let component: Page22;
  let fixture: ComponentFixture<Page22>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Page22]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Page22);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
