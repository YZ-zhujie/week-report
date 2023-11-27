import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoleSelectComponent } from './role-select/role-select.component';
import {ReactiveFormsModule} from "@angular/forms";
import {NzSelectModule} from "ng-zorro-antd/select";
import {PipeModule} from "../../share/pipe/pipe.module";


/**
 * 角色模块
 */
@NgModule({
  declarations: [
    RoleSelectComponent
  ],
  exports: [
    RoleSelectComponent
  ],
    imports: [
        CommonModule,
        ReactiveFormsModule,
        NzSelectModule,
        PipeModule
    ]
})
export class RoleModule { }
