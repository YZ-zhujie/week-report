import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OverallRankRoutingModule } from './overall-rank-routing.module';
import { IndexComponent } from './index/index.component';
import { DetailComponent } from './detail/detail.component';
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";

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
        OverallRankRoutingModule,
        YzPageModule,
        YzSizeModule
    ]
})
export class OverallRankModule { }
