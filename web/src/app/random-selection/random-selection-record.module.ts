import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomSelectionRecordRoutingModule } from './random-selection-record-routing.module';
import { IndexComponent } from './index/index.component';
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";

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
    YzPageModule,
    YzSizeModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class RandomSelectionRecordModule { }
