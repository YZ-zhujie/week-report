import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailRoutingModule } from './detail-routing.module';
import { IndexComponent } from './index/index.component';
import { VoteComponent } from './vote/vote.component';
import {DialogEntryModule} from "../../../common/dialog-entry/dialog-entry.module";
import { RandomSelectionComponent } from './random-selection/random-selection.component';
import {RoleModule} from "../../role/role.module";
import {ReactiveFormsModule} from "@angular/forms";

/**
 * 周汇报详情模块
 */
@NgModule({
  declarations: [IndexComponent, VoteComponent, RandomSelectionComponent],
  exports: [
    RandomSelectionComponent
  ],
  imports: [
    CommonModule,
    DetailRoutingModule,
    DialogEntryModule,
    RoleModule,
    ReactiveFormsModule,
  ]
})
export class DetailModule { }
