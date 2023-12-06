import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailRoutingModule } from './detail-routing.module';
import { IndexComponent } from './index/index.component';
import { VoteComponent } from './vote/vote.component';
import {DialogEntryModule} from "../../../common/dialog-entry/dialog-entry.module";
import { RandomSelectionComponent } from './random-selection/random-selection.component';
import {RoleModule} from "../../role/role.module";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {RandomSelectPipe} from "../../../share/pipe/random-select.pipe";
import {IsAttendPipe} from "../../../share/pipe/is-attend.pipe";
import { EditComponent } from './edit/edit.component';
import {MemberModule} from "../../member/member.module";
import {MatTooltipModule} from "@angular/material/tooltip";
import {AuthorityModule} from "../../../common/authority/authority.module";
import { ManualSelectionComponent } from './manual-selection/manual-selection.component';
import {NzSwitchModule} from "ng-zorro-antd/switch";


/**
 * 周汇报详情模块
 */
@NgModule({

  declarations: [ IndexComponent, VoteComponent, RandomSelectionComponent, RandomSelectPipe, IsAttendPipe, EditComponent, ManualSelectionComponent],
    imports: [
        CommonModule,
        DetailRoutingModule,
        DialogEntryModule,
        RoleModule,
        ReactiveFormsModule,
        MemberModule,
        FormsModule,
        MatTooltipModule,
        AuthorityModule,
        NzSwitchModule,
    ],
  exports: [
    RandomSelectionComponent
  ],
})
export class DetailModule { }
