import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManualSelectionComponent } from './manual-selection.component';

describe('ManualSelectionComponent', () => {
  let component: ManualSelectionComponent;
  let fixture: ComponentFixture<ManualSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManualSelectionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManualSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
