import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VoteRoutingModule } from './vote-routing.module';
import { IndexComponent } from './index/index.component';

/**
 * 投票记录的模块
 */
@NgModule({
  declarations: [
    IndexComponent
  ],
  imports: [
    CommonModule,
    VoteRoutingModule
  ]
})
export class VoteModule { }
