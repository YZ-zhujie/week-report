import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VoteRoutingModule } from './vote-routing.module';
import { IndexComponent } from './index/index.component';
import {ReactiveFormsModule} from "@angular/forms";
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import {NzSwitchModule} from "ng-zorro-antd/switch";
import {PipeModule} from "../../share/pipe/pipe.module";
import {AuthorityModule} from "../../common/authority/authority.module";

/**
 * 投票记录的模块
 */
@NgModule({
  declarations: [
    IndexComponent
  ],
    imports: [
        CommonModule,
        VoteRoutingModule,
        ReactiveFormsModule,
        YzSizeModule,
        NzSwitchModule,
        PipeModule,
        YzPageModule,
        AuthorityModule
    ]
})
export class VoteModule { }
