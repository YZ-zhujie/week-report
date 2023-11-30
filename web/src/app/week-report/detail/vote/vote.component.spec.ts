import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoteComponent } from './vote.component';
import {RouterTestingModule} from "@angular/router/testing";
import {VoteModule} from "../../../vote/vote.module";
import {MemberSelectComponent} from "../../../member/member-select/member-select.component";
import {MemberModule} from "../../../member/member.module";
import {HttpClientTestingModule} from "@angular/common/http/testing";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";

describe('对每周汇报进行投票 VoteComponent', () => {
  let component: VoteComponent;
  let fixture: ComponentFixture<VoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VoteComponent ],
      imports: [
        RouterTestingModule,
        MemberModule,
        HttpClientTestingModule,
        BrowserAnimationsModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
