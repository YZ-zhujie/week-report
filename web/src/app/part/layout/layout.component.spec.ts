import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutComponent } from './layout.component';
import {RouterTestingModule} from "@angular/router/testing";
import {HeaderModule} from "../header/header.module";
import {MenuModule} from "../menu/menu.module";
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('LayoutComponent', () => {
  let component: LayoutComponent;
  let fixture: ComponentFixture<LayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LayoutComponent ],
      imports: [
        HeaderModule,
        RouterTestingModule,
        MenuModule,
        HttpClientTestingModule
      ],
      teardown: {
        destroyAfterEach: false
      }
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
