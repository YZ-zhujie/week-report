import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {IndexComponent} from "./index/index.component";
import {DialogEntryComponent} from "../../../common/dialog-entry/dialog-entry-component";
import {VoteComponent} from "./vote/vote.component";
import {RandomSelectionComponent} from "./random-selection/random-selection.component";
import {EditComponent} from "./edit/edit.component";
import {UserGuard} from "../../auth/route-guard/user-guard";
import {ManualSelectionComponent} from "./manual-selection/manual-selection.component";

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
      },
      {
        path: 'randomSelection',
        component: DialogEntryComponent,
        data: {
          component: RandomSelectionComponent
        }
      },
      {
        path: 'manualSelection',
        component: DialogEntryComponent,
        data: {
          component: ManualSelectionComponent
        }
      },
      {
        path: 'edit/:contextId',
        canActivate: [UserGuard],
        component: DialogEntryComponent,
        data: {
          component: EditComponent,
        },
       
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DetailRoutingModule { }
