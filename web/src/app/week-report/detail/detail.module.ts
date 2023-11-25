import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DetailRoutingModule } from './detail-routing.module';
import { IndexComponent } from './index/index.component';
import { VoteComponent } from './vote/vote.component';
import {DialogEntryModule} from "../../../common/dialog-entry/dialog-entry.module";


@NgModule({
  declarations: [ IndexComponent, VoteComponent],
  imports: [
    CommonModule,
    DetailRoutingModule,
    DialogEntryModule
  ]
})
export class DetailModule { }
