import {NgModule} from '@angular/core';
import {HTTP_INTERCEPTORS} from "@angular/common/http";
import {MockApiInterceptor} from "@yunzhi/ng-mock-api";
import {UserApi} from "./user-api";
import {WeekReportApi} from "./week-report-api";
import {RoleApi} from "./role-api";
import {ContextApi} from "./context-api";

export const apis = [
  UserApi,
  WeekReportApi,
  RoleApi,
  ContextApi
]

@NgModule({
  providers: [
    {
      provide: HTTP_INTERCEPTORS, multi: true, useClass: MockApiInterceptor.forRoot(apis)
    }
  ]
})
export class ApiDemoModule {
}
