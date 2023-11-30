import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomSelectionRecordRoutingModule } from './random-selection-record-routing.module';
import { IndexComponent } from './index/index.component';
import {ReactiveFormsModule} from "@angular/forms";
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";

/**
 * 随机选人历史记录模块
 */
@NgModule({
  declarations: [
    IndexComponent
  ],
    imports: [
        CommonModule,
        RandomSelectionRecordRoutingModule,
        ReactiveFormsModule,
        YzPageModule,
        YzSizeModule
    ]
})
export class RandomSelectionRecordModule { }
