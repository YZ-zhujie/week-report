import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomSelectionRecordRoutingModule } from './random-selection-record-routing.module';
import { IndexComponent } from './index/index.component';


@NgModule({
  declarations: [
    IndexComponent
  ],
  imports: [
    CommonModule,
    RandomSelectionRecordRoutingModule
  ]
})
export class RandomSelectionRecordModule { }
