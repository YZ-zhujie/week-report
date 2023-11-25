import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {WeekReportModule} from "./week-report/week-report.module";

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    WeekReportModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
