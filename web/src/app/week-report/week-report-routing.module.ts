import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import {WeekReportComponent} from "./week-report.component";
import {DetailComponent} from "./detail/detail.component";

/**
 * 周汇报路由模块
 */
const routes: Routes = [
  {
    path: '',
    component: WeekReportComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WeekReportRoutingModule { }
