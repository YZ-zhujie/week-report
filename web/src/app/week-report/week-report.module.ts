import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeekReportComponent } from './week-report.component';
import {RouterLink} from "@angular/router";


/**
 * 周汇报模块
 */
@NgModule({
  declarations: [
    WeekReportComponent
  ],
  imports: [
    CommonModule,
    RouterLink
  ]
})
export class WeekReportModule { }
