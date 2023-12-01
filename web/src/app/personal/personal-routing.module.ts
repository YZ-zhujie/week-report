import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from '@angular/router';
import {IndexComponent} from './index/index.component';
import {PasswordChangeComponent} from "./password-change/password-change.component";
import {DialogEntryComponent} from "../../common/dialog-entry/dialog-entry-component";

const routes: Routes = [
  {
    path: '',
    component: IndexComponent,
    children: [
      {
        path: 'changePassword',
        component: DialogEntryComponent,
        data: {
          component: PasswordChangeComponent
        }
      }
    ]
  }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class PersonalRoutingModule { }
