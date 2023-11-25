import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RandomSelectionRoutingModule } from './random-selection-routing.module';
import { RandomSelectionComponent } from './random-selection.component';


@NgModule({
  declarations: [
    RandomSelectionComponent
  ],
  imports: [
    CommonModule,
    RandomSelectionRoutingModule
  ]
})
export class RandomSelectionModule { }
