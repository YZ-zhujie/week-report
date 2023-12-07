import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {LayoutComponent} from "./part/layout/layout.component";
import {RouteGuard} from "./auth/route-guard/route-guard";

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
      },
      {
        path: 'weekReport',
        loadChildren: () => import('./week-report/week-report.module').then(m => m.WeekReportModule)
      },
      {
        path: 'weekReport/detail/:id',
        loadChildren: () => import('./week-report/detail/detail.module').then(m => m.DetailModule)
      },
      {
        path: 'randomSelection',
        loadChildren: () => import('./random-selection/random-selection-record.module').then(m => m.RandomSelectionRecordModule)
      },
      {
        path: 'member',
        canActivate: [RouteGuard],
        loadChildren: () => import('./member/member.module').then(m => m.MemberModule),
      },
      {
        path: 'vote',
        loadChildren: () => import('./vote/vote.module').then(m => m.VoteModule),
        canActivate: [RouteGuard]
      },
      {
        path: 'overallRank',
        loadChildren: () => import('./overall-rank/overall-rank.module').then(m => m.OverallRankModule)
      },
      {
        path: 'personal',
        loadChildren: () => import('./personal/personal.module').then(m => m.PersonalModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
