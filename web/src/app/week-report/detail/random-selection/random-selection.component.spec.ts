import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RandomSelectionComponent } from './random-selection.component';
import {RouterTestingModule} from "@angular/router/testing";

describe('weekReport-> detail->RandomSelectionComponent', () => {
  let component: RandomSelectionComponent;
  let fixture: ComponentFixture<RandomSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RandomSelectionComponent ],
      imports: [
        RouterTestingModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RandomSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
