import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexComponent } from './index.component';
import {RouterTestingModule} from "@angular/router/testing";
import {HttpClientTestingModule} from "@angular/common/http/testing";
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import {ReactiveFormsModule} from "@angular/forms";
import {PipeModule} from "../../../share/pipe/pipe.module";
import {NzSwitchModule} from "ng-zorro-antd/switch";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {YzUploaderModule} from "../../../common/component/yz-uploader/yz-uploader.module";

describe('member->IndexComponent', () => {
  let component: IndexComponent;
  let fixture: ComponentFixture<IndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndexComponent ],
      imports: [
        RouterTestingModule,
        HttpClientTestingModule,
        YzSizeModule,
        YzPageModule,
        ReactiveFormsModule,
        PipeModule,
        NzSwitchModule,
        BrowserAnimationsModule,
        YzUploaderModule,
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
