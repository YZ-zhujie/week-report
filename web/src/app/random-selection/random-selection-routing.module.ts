import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {RandomSelectionComponent} from "./random-selection.component";

const routes: Routes = [
  {
    path: '',
    component: RandomSelectionComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RandomSelectionRoutingModule { }
