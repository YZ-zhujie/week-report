import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterLink} from "@angular/router";
import {WeekReportRoutingModule} from "./week-report-routing.module";
import { IndexComponent } from './index/index.component';


/**
 * 周汇报模块
 */
@NgModule({
  declarations: [
    IndexComponent
  ],
  imports: [
    CommonModule,
    RouterLink,
    WeekReportRoutingModule,
  ]
})
export class WeekReportModule { }
