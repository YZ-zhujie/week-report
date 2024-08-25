import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterLink} from "@angular/router";
import {WeekReportRoutingModule} from "./week-report-routing.module";
import { IndexComponent } from './index/index.component';
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import { EditComponent } from './edit/edit.component';
import { AddComponent } from './add/add.component';
import {DialogEntryModule} from "../../common/dialog-entry/dialog-entry.module";
import {NzDatePickerModule} from "ng-zorro-antd/date-picker";
import { registerLocaleData } from '@angular/common';
import zh from '@angular/common/locales/zh';
import {MatTooltipModule} from "@angular/material/tooltip";
import {AuthorityModule} from "../../common/authority/authority.module";
import {RoleModule} from "../role/role.module";
registerLocaleData(zh);

/**
 * 周汇报模块
 */
@NgModule({
  declarations: [
    IndexComponent,
    EditComponent,
    AddComponent
  ],
    imports: [
        CommonModule,
        RouterLink,
        WeekReportRoutingModule,
        YzSizeModule,
        YzPageModule,
        FormsModule,
        ReactiveFormsModule,
        DialogEntryModule,
        NzDatePickerModule,
        MatTooltipModule,
        AuthorityModule,
        RoleModule
    ],
})
export class WeekReportModule { }
