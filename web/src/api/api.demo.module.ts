import {NgModule} from '@angular/core';
import {HTTP_INTERCEPTORS} from "@angular/common/http";
import {MockApiInterceptor} from "@yunzhi/ng-mock-api";
import {UserApi} from "./user-api";
import {WeekReportApi} from "./week-report-api";
import {RoleApi} from "./role-api";


@NgModule({
  declarations: [],
  providers: [
    {
      provide: HTTP_INTERCEPTORS, multi: true, useClass: MockApiInterceptor.forRoot([
        UserApi,
        WeekReportApi,
        RoleApi
      ])
    }
  ]
})
export class ApiDemoModule {
}
