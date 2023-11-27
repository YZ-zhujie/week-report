import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RandomSelectionComponent } from './random-selection.component';
import {RouterTestingModule} from "@angular/router/testing";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {RoleModule} from "../../../role/role.module";
import {HttpClientTestingModule, HttpTestingController} from "@angular/common/http/testing";

describe('weekReport-> detail->RandomSelectionComponent', () => {
  let component: RandomSelectionComponent;
  let fixture: ComponentFixture<RandomSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RandomSelectionComponent ],
      imports: [
        RouterTestingModule,
        BrowserAnimationsModule,
        RoleModule,
        HttpClientTestingModule,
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
