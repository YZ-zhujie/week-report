import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OverallRankRoutingModule } from './overall-rank-routing.module';
import { IndexComponent } from './index/index.component';
import { DetailComponent } from './detail/detail.component';

/**
 * 总排名模块
 */
@NgModule({
  declarations: [
    IndexComponent,
    DetailComponent
  ],
  imports: [
    CommonModule,
    OverallRankRoutingModule
  ]
})
export class OverallRankModule { }
