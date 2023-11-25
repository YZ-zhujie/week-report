import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DialogEntryComponent} from "../../../common/dialog-entry/dialog-entry-component";
import {IndexComponent} from "./index/index.component";
import {VoteComponent} from "./vote/vote.component";

const routes: Routes = [
  {
    path: '',
    component: IndexComponent,
    children: [
      {
        path: 'vote',
        component: DialogEntryComponent,
        data: {
          component: VoteComponent
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DetailRoutingModule { }
