import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MemberRoutingModule } from './member-routing.module';
import { IndexComponent } from './index/index.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import { AddComponent } from './add/add.component';
import {NzDatePickerModule} from "ng-zorro-antd/date-picker";
import {DialogEntryModule} from "../../common/dialog-entry/dialog-entry.module";
import {PipeModule} from "../../share/pipe/pipe.module";
import {RoleModule} from "../role/role.module";

/**
 * 成员模块
 */
@NgModule({
  declarations: [
    IndexComponent,
    AddComponent
  ],
  imports: [
    CommonModule,
    MemberRoutingModule,
    ReactiveFormsModule,
    YzSizeModule,
    YzPageModule,
    FormsModule,
    DialogEntryModule,
    PipeModule,
    RoleModule
  ]
})
export class MemberModule { }
