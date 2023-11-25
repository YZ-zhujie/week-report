import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import { CommonModule } from '@angular/common';

import { LayoutComponent } from './layout.component';
import {HeaderModule} from "../header/header.module";
import {MenuModule} from "../menu/menu.module";
import {RouterModule} from "@angular/router";


@NgModule({
  declarations: [
    LayoutComponent,
  ],
  imports: [
    CommonModule,
    MenuModule,
    RouterModule,
    HeaderModule
  ],
})
export class LayoutModule { }
