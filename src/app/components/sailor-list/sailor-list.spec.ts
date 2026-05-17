import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SailorList } from './sailor-list';

describe('SailorList', () => {
  let component: SailorList;
  let fixture: ComponentFixture<SailorList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SailorList],
    }).compileComponents();

    fixture = TestBed.createComponent(SailorList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
