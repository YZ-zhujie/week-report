import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterLink} from "@angular/router";
import {WeekReportRoutingModule} from "./week-report-routing.module";
import { IndexComponent } from './index/index.component';
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import { AddComponent } from './add/add.component';
import {DialogEntryModule} from "../../common/dialog-entry/dialog-entry.module";


/**
 * 周汇报模块
 */
@NgModule({
  declarations: [
    IndexComponent,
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
    DialogEntryModule
  ]
})
export class WeekReportModule { }
