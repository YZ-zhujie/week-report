import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DetailComponent} from "./detail.component";

const routes: Routes = [
  {
    path: '',
    component: DetailComponent,
    children: [
      // {
      //   path: 'vote',
      //   component: DialogEntryComponent
      // }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DetailRoutingModule { }
