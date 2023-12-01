import {NgModule} from '@angular/core';
import {HTTP_INTERCEPTORS} from "@angular/common/http";
import {MockApiInterceptor} from "@yunzhi/ng-mock-api";
import {UserApi} from "./user-api";
import {WeekReportApi} from "./week-report-api";
import {RoleApi} from "./role-api";
import {ContextApi} from "./context-api";
import {VoteApi} from "./vote-api";
import {RandomSelectionApi} from "./random-selection-api";
import {RankApi} from "./rank-api";

export const apis = [
  UserApi,
  WeekReportApi,
  RoleApi,
  ContextApi,
  VoteApi,
  RandomSelectionApi,
  RankApi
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
