import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleSelectOneComponent } from './role-select-one.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {HttpClientTestingModule} from "@angular/common/http/testing";
import {NzSelectModule} from "ng-zorro-antd/select";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {PipeModule} from "../../../share/pipe/pipe.module";

describe('RoleSelectOneComponent', () => {
  let component: RoleSelectOneComponent;
  let fixture: ComponentFixture<RoleSelectOneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoleSelectOneComponent ],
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

    fixture = TestBed.createComponent(RoleSelectOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
