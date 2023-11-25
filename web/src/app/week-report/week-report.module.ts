import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeekReportComponent } from './week-report.component';
import {RouterLink} from "@angular/router";
import {WeekReportRoutingModule} from "./week-report-routing.module";
import { DetailComponent } from './detail/detail.component';


/**
 * 周汇报模块
 */
@NgModule({
  declarations: [
    WeekReportComponent
  ],
  imports: [
    CommonModule,
    RouterLink,
    WeekReportRoutingModule,
  ]
})
export class WeekReportModule { }
