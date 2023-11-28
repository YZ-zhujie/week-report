import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RoleSelectComponent} from './role-select/role-select.component';
import {ReactiveFormsModule} from "@angular/forms";
import {NzSelectModule} from "ng-zorro-antd/select";
import {PipeModule} from "../../share/pipe/pipe.module";
import {RoleSelectOneComponent} from './role-select-one/role-select-one.component';


/**
 * 角色模块
 */
@NgModule({
  declarations: [RoleSelectComponent, RoleSelectOneComponent],
  exports: [RoleSelectComponent, RoleSelectOneComponent],
  imports: [CommonModule, ReactiveFormsModule, NzSelectModule, PipeModule]
})
export class RoleModule {
}
