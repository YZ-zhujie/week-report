import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MemberRoutingModule} from './member-routing.module';
import {IndexComponent} from './index/index.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import {AddComponent} from './add/add.component';
import {DialogEntryModule} from "../../common/dialog-entry/dialog-entry.module";
import {PipeModule} from "../../share/pipe/pipe.module";
import {RoleModule} from "../role/role.module";
import {EditComponent} from './edit/edit.component';
import {NzSwitchModule} from "ng-zorro-antd/switch";
import {MemberSelectComponent} from './member-select/member-select.component';
import {NzSelectModule} from "ng-zorro-antd/select";
import {MatTooltipModule} from "@angular/material/tooltip";
import {PersonalModule} from "../personal/personal.module";
import {YzUploaderModule} from "../../common/component/yz-uploader/yz-uploader.module";
import { MemberSelectMultipleComponent } from './member-select-multiple/member-select-multiple.component';

/**
 * 成员模块
 */
@NgModule({
  declarations: [
    IndexComponent,
    AddComponent,
    EditComponent,
    MemberSelectComponent,
    MemberSelectMultipleComponent
  ],
    exports: [
        MemberSelectComponent,
        MemberSelectMultipleComponent
    ],
  imports: [
    CommonModule,
    MemberRoutingModule,
    ReactiveFormsModule,
    YzSizeModule,
    YzPageModule,
    FormsModule,
    DialogEntryModule,
    PipeModule,
    RoleModule,
    NzSwitchModule,
    NzSelectModule,
    MatTooltipModule,
    PersonalModule,
    YzUploaderModule
  ]
})
export class MemberModule {
}
