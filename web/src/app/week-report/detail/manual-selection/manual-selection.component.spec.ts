import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManualSelectionComponent } from './manual-selection.component';
import {RouterTestingModule} from "@angular/router/testing";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {RoleModule} from "../../../role/role.module";
import {HttpClientTestingModule} from "@angular/common/http/testing";
import {MemberModule} from "../../../member/member.module";
import {ReactiveFormsModule} from "@angular/forms";

describe('ManualSelectionComponent', () => {
  let component: ManualSelectionComponent;
  let fixture: ComponentFixture<ManualSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManualSelectionComponent ],
      imports: [
        RouterTestingModule,
        BrowserAnimationsModule,
        RoleModule,
        HttpClientTestingModule,
        MemberModule,
        ReactiveFormsModule
      ]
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
