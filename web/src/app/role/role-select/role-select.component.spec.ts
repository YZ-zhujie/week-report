import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleSelectComponent } from './role-select.component';
import {HttpClientTestingModule, HttpTestingController} from "@angular/common/http/testing";
import {NzSelectModule} from "ng-zorro-antd/select";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {PipeModule} from "../../../share/pipe/pipe.module";

describe('RoleSelectComponent', () => {
  let component: RoleSelectComponent;
  let fixture: ComponentFixture<RoleSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoleSelectComponent ],
      imports: [
        HttpClientTestingModule,
        ReactiveFormsModule,
        FormsModule,
        NzSelectModule,
        BrowserAnimationsModule,
        PipeModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoleSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
